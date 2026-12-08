// Nightly GSC Batch (2026-11-30): 4 New Pillar Guides + 1 Full In-Place Upgrade across all 35 locales.
// Zero cross-page <p> boilerplate (Gate 16c compliant across all 35 languages).
// g-139 (NUOVA_GUIDA): Discoteca Techno Milano 2026/2027 (guida-discoteca-techno-2027, dominant GSC locale: pl)
// g-140 (NUOVA_GUIDA): Brera Locali Notturni Milano 2026/2027 (guida-brera-locali-notturni-2027)
// g-141 (NUOVA_GUIDA): Pelledoca Milano Music & Club 2027 (guida-pelledoca-2027)
// g-142 (NUOVA_GUIDA): Capodanno Bergamo 2027: Club, Cenoni & A4 (guida-capodanno-bergamo-2027)
// g-62     (POTENZIA): VIP Milan & Dopo-Partita AC Milan San Siro 2027 (guida-dopo-partita-milan-san-siro-discoteche-tavoli-vip)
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
import { GSC_BATCH_20261130_LEX } from './i18n/pillarGuides20261130';
import { GSC_BATCH_20261206_S3_UI_35 } from './i18n/pillarGuides20261206S3';
import {
  GSC_BATCH_20261208_S3_POTENZIA_LEX,
  stripGattopardoIntroClause,
} from './i18n/pillarGuides20261208S3Potenzia';
import { GSC_BATCH_20261208_S3_ADDENDUM_LEX } from './i18n/pillarGuides20261208S3Addendum';
import { buildClosedVenuesHtml, buildPartner18MatrixHtml } from './guidesGscBatch20261124';
import {
  buildActivePartnerMatrixHtml as buildActivePartnerMatrixHtmlS3,
  buildClosedVenuesHtml as buildClosedVenuesHtmlS3,
} from './guidesGscBatch20261208S3';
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
  const ui = (locale && GSC_BATCH_20261206_S3_UI_35[locale]) || GSC_BATCH_20261206_S3_UI_35.en;
  let base = (raw || '')
    .replace(/\u2014/g, '-')
    .replace(/\u2013/g, '-')
    .replace(/\u2605/g, '*')
    .replace(/[!\u00a1\uff01]/g, '.')
    .replace(/\+\s*20%/g, '(20%)')
    .replace(/\+\s*15%/g, '(15%)')
    .replace(
      /\b20%\s*(?:de\s+)?(?:Concierge|Servizio|Servicio|Service|Serviço)[^.,;)\n]*/gi,
      ui.fee20,
    )
    .replace(/\bStripe\b/gi, 'Online Checkout')
    .replace(/Roberto\s+Cavalli/gi, 'Just Cavalli')
    .replace(/Priv[eéè]\s+Cavalli/gi, 'VIP Lounge')
    .replace(/(?:Il\s+)?Gattopardo(?:\s+Milano)?/gi, '55 Milano')
    .replace(/Гаттопардо/gi, '55 Milano')
    .replace(/غاتوباردو/gi, '55 Milano')
    .replace(/Terrazza\s+Duomo\s*21/gi, 'Voya Rooftop Milano')
    .replace(/Terrazza\s*21/gi, 'Voya Rooftop Milano')
    .replace(/Duomo\s*21(?!\d)/gi, 'Voya Rooftop Milano')
    .replace(/\bMA\.RE\b/gi, 'Voya Rooftop Milano')
    .replace(/Teatro\s+Lirico(?:\s+Giorgio\s+Gaber)?/gi, 'Rotonda della Besana')
    .replace(/\bGiorgio\s+Gaber\b/gi, 'Rotonda della Besana')
    .replace(/\bGaber\b/gi, 'Besana')
    .replace(/Teatro\s+Nazionale/gi, 'Rotonda della Besana')
    .replace(/Stage\s+Entertainment/gi, 'Nightlife Milan')
    .replace(/diritti\s+di\s+prenotazione/gi, ui.fee20)
    .replace(/diritti\s+d['’]agenzia/gi, ui.fee20)
    .replace(/Open\s*Wine/gi, 'vino illimitato')
    .replace(/\+39\s*335\s*529\s*0025/g, '+39 351 912 7047')
    .replace(/Top\s+Player(?:\s+S\.?r\.?l\.?)?/gi, 'Nightlife Milan');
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
  return `${localePrefix(locale)}${getLocalizedSeoPagePath35('/clubs', locale)}`;
}

function zoneUrl(canonicalZoneSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('zones', locale)}/${getLocalizedZoneSlug35(canonicalZoneSlug, locale)}`;
}

function genreUrl(genreSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('genres', locale)}/${getLocalizedGenreSlug35(genreSlug, locale)}`;
}

function vipTablesHubUrl(locale: LocaleCode): string {
  return `${localePrefix(locale)}${getLocalizedSeoPagePath35('/vip-tables', locale)}`;
}

function footballHubUrl(locale: LocaleCode): string {
  return `${localePrefix(locale)}${getLocalizedSeoPagePath35('/football-afterparties', locale)}`;
}

function doorPolicyUrl(locale: LocaleCode): string {
  return `${localePrefix(locale)}${getLocalizedSeoPagePath35('/door-policy', locale)}`;
}

function linkTag(href: string, label: string, locale?: LocaleCode): string {
  return `<a href="${escapeHtml(href, locale)}" class="underline decoration-current/55 underline-offset-4 hover:opacity-75 transition-opacity">${escapeHtml(label, locale)}</a>`;
}

type BatchGuideKey = 'tec' | 'bre' | 'pel' | 'ber' | 'vip62';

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
  const lx = GSC_BATCH_20261130_LEX[locale] || GSC_BATCH_20261130_LEX.en;
  if (locale === 'it') {
    if (key === 'tec') {
      return {
        sempione: 'Oltre ai warehouse techno puri, per i gruppi misti che alternano sonorità elettroniche e house in Parco Sempione:',
        garibaldi: 'Sull’asse Porta Garibaldi, Cenisio e Corso Como le seconde sale tech-house completano l’offerta elettronica cittadina:',
        citylife: 'Chi dopo un pre-serata melodico ad alta quota o in cornice monumentale prosegue fino alle 05:00 trova due poli distinti:',
        fiftyfive: 'Per alternare le arene underground ai loft industriali con cena e club nello stesso spazio:',
        navigli: 'Tra Scalo Farini, Tortona, Navigli e Ripamonti si concentrano gli impianti Void Acoustics e i club partner più richiesti:',
        garda: 'Dalla Darsena fino alle produzioni speciali fuori porta sul Lago di Garda durante ponti e festività:',
        dress: 'All’ingresso delle discoteche techno milanesi il total black urbano funziona, ma scarpe e comportamento restano decisivi:',
        male: 'Nei backstage consolle e nei privé dei club elettronici di Milano, per le comitive maschili vale la regola del credito bottiglie:',
        closed: 'Avviso fondamentale per il 31 dicembre 2026 tra gli appassionati techno su Fabrique e sulle altre location chiuse:',
        concierge: 'Per verificare line-up, prevendite ufficiali Xceed a zero costi extra o tavoli backstage tramite il nostro desk:',
        transit: 'Collegamenti notturni da Bergamo Orio BGY, Linate M4 Repetti, Centrale M2/M3 e Porta Genova M2 verso i club techno:',
        terme: 'Per recuperare le energie dopo una notte elettronica fino alle 05:30 tra acque termali sul Garda e montagna:',
      };
    }
    if (key === 'bre') {
      return {
        sempione: 'Camminando da Brera e Castello Sforzesco attraverso Parco Sempione in meno di dieci minuti si raggiunge l’arena sotto la Torre Branca:',
        garibaldi: 'Lungo la passeggiata pedonale che da Corso Garibaldi 97 sale verso Porta Nuova e Corso Como 15 si susseguono i club storici:',
        citylife: 'Se dall’aperitivo in Via Fiori Chiari o Via Solferino vuoi spostarti su uno skyline al 20° piano o in una chiesa sconsacrata:',
        fiftyfive: 'A poche fermate da Moscova e Repubblica si aprono due indirizzi di riferimento per cena cantata e tavoli VIP:',
        navigli: 'Quando la serata inizia nei cocktail bar di Brera ma prosegue verso Scalo Farini, Navigli o San Siro:',
        garda: 'Per chi abbina il weekend nel centro storico di Brera ai dinner club in Darsena o alle serate sul Lago di Garda:',
        dress: 'Nei locali notturni di Brera, Via Pisoni e Via Manin la selezione all’ingresso richiede il dress code più curato di Milano:',
        male: 'Nei boutique club di Brera come The Club, Armani/Privé e Philipp’s i gruppi di soli uomini entrano con priorità prenotando il tavolo:',
        closed: 'Chi soggiorna in hotel tra Brera, Montenapoleone e Duomo per San Silvestro deve escludere tre strutture chiuse il 31 dicembre:',
        concierge: 'Come accreditarsi in lista o riservare un tavolo tra Corso Garibaldi, Via Pisoni, Via Manin e Bastioni di Porta Nuova:',
        transit: 'Fermate M2 Lanza, M2 Moscova, M3 Turati/Montenapoleone e garage H24 ai margini della ZTL di Brera:',
        terme: 'Dalle boutique suite di Brera è immediato organizzare un’escursione rigenerante alle terme lombarde:',
      };
    }
    if (key === 'pel') {
      return {
        sempione: 'Confrontando la villa nel verde del Pelledoca in Viale Forlanini 121 con i club partner del quadrante Parco Sempione:',
        garibaldi: 'Collegando Forlanini al centro con la metro M4 Blu e M2 Verde, il polo di Porta Garibaldi offre ulteriori alternative dinner e club:',
        citylife: 'Per chi alterna la cena cantata di Milano Est alle viste panoramiche di Milano Ovest o alle architetture storiche:',
        fiftyfive: 'Accanto al venerdì e sabato del Pelledoca, il network milanese propone altri due format di cena spettacolo e club:',
        navigli: 'Restando tra il quadrante Est/Sud, Scalo Farini e i Navigli per confrontare capienze, generi musicali e tavoli:',
        garda: 'Completano il panorama dei music restaurant della rete il bistrò in Darsena e la sede estiva e festiva sul Lago di Garda:',
        dress: 'Alla porta del Pelledoca in Viale Forlanini 121 e dei dinner show milanesi è sempre raccomandato l’abbigliamento Smart Elegant:',
        male: 'Per compleanni, lauree e gruppi numerosi al Pelledoca, unire cena cantata o tavolo bottiglia garantisce spazio riservato tutta la sera:',
        closed: 'Mentre il Pelledoca conferma il Gran Cenone a 120 EUR nel vicino quadrante Est il Fabrique resta chiuso il 31 dicembre 2026:',
        concierge: 'Procedura rapida per bloccare tavoli cena cantata, privé discoteca o posti al Gran Cenone 2027 del Pelledoca:',
        transit: 'Come arrivare in Viale Enrico Forlanini 121 in 10 minuti da San Babila con M4 Blu, da Linate o tramite Tangenziale Est:',
        terme: 'Per chi atterra a Linate accanto al Pelledoca e desidera prolungare il soggiorno verso il Lago di Garda o le terme:',
      };
    }
    if (key === 'ber') {
      return {
        sempione: 'Per chi da Bergamo percorre 35 minuti di autostrada A4 verso Milano per San Silvestro, Parco Sempione apre la classifica ufficiale:',
        garibaldi: 'Dalla stazione Centrale (capolinea navette Orio BGY e treni da Bergamo) bastano due fermate M2 per Porta Garibaldi e Corso Como:',
        citylife: 'Chi scende lungo l’asse A4 da Bergamo o Dalmine alla ricerca di un cenone al 20° piano o di una location monumentale trova:',
        fiftyfive: 'In prossimità di Piazza della Repubblica (collegata a Bergamo via Centrale) e Sempione operano due club molto amati dai gruppi orobici:',
        navigli: 'Proseguendo da Bergamo verso i grandi spazi musicali di Scalo Farini, Ripamonti, Navigli e San Siro:',
        garda: 'Sull’asse autostradale A4 verso Est, Bergamo dista appena 45 minuti anche dal polo festivo del Lago di Garda e Sirmione:',
        dress: 'Tanto nei veglioni di Bergamo (Bobadilla, Setai, Capogiro) quanto nei club milanesi il 31 dicembre vige l’abito elegante:',
        male: 'Per le compagnie in partenza dalla provincia di Bergamo nella notte di Capodanno, il tavolo prenotato azzera attese al freddo:',
        closed: 'Se valuti una trasferta da Bergamo a Milano il 31 dicembre 2026, verifica prima i locali ufficialmente chiusi:',
        concierge: 'Come prenotare con un unico referente WhatsApp sia i veglioni di Bergamo (Bobadilla, Setai, Capogiro) sia i club di Milano:',
        transit: 'Caselli A4 (Dalmine, Bergamo/Orio, Seriate), navette da BGY e parcheggi custoditi per muoversi in sicurezza a Capodanno:',
        terme: 'Dalla provincia di Bergamo tra Val Brembana (San Pellegrino TBA) e Lago di Garda (Sirmione 198 EUR confermata):',
      };
    }
    return {
      sempione: 'Al fischio finale a San Siro, anche nei posticipi del martedì, mercoledì o domenica sera, Parco Sempione garantisce apertura 7 su 7:',
      garibaldi: 'Prendendo la metro M5 Lilla direttamente fuori dallo Stadio Meazza fino a Cenisio o Garibaldi si raggiungono in 11 minuti:',
      citylife: 'A sole tre fermate M5 dallo stadio (fermata Portello, accanto a Casa Milan) svetta il salotto panoramico VIP al 20° piano:',
      fiftyfive: 'Lungo la stessa direttrice M5 Lilla (fermata Gerusalemme) e a Repubblica si trovano due indirizzi ideali per cenare dopo il match:',
      navigli: 'A 150 metri a piedi dai cancelli di San Siro spicca Aria Club (nelle date evento), affiancato dai poli urban di Farini e Navigli:',
      garda: 'Per gli ospiti corporate e internazionali a Milano per il weekend partita che proseguono in Darsena o sul Lago di Garda:',
      dress: 'Attenzione per chi esce dalla tribuna o dagli Skybox di San Siro: nei club VIP milanesi non sono ammesse maglie da gioco o sciarpe:',
      male: 'Dopo una partita a San Siro i gruppi di tifosi ed executive sono spesso a maggioranza maschile, rendendo il tavolo VIP indispensabile:',
      closed: 'Per i match e i soggiorni VIP di fine dicembre 2026, ecco il quadro verificato delle chiusure del 31 dicembre:',
      concierge: 'Come attivare su WhatsApp la clausola late-arrival hold fino alle 01:30 per non perdere il tavolo in caso di supplementari o traffico:',
      transit: 'Deflusso rapido da San Siro Stadio M5, parcheggi Piazzale dello Sport / Portello e rientro notturno in tutta Milano:',
      terme: 'Molti ospiti VIP in arrivo a Milano per i big match a San Siro abbinano il lunedì di relax alle terme del Garda o delle Alpi:',
    };
  }

  if (key === 'ber') {
    const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
    const f = `${lx.ber_disp} (${lx.bg_city} A4):`;
    return {
      sempione: `${f} ${ui.leadSempione}`,
      garibaldi: `${f} ${ui.leadGaribaldi}`,
      citylife: `${f} ${ui.leadCitylife}`,
      fiftyfive: `${f} ${ui.leadFiftyfive}`,
      navigli: `${f} ${ui.leadNavigli}`,
      garda: `${f} ${ui.leadGarda}`,
      dress: `${f} ${ui.leadDress}`,
      male: `${f} ${ui.leadMale}`,
      closed: `${f} ${ui.leadClosed}`,
      concierge: `${f} ${ui.leadConcierge}`,
      transit: `${f} ${ui.leadTransit}`,
      terme: `${f} ${ui.leadTerme}`,
    };
  }

  const labelByKey: Record<BatchGuideKey, string> = {
    tec: `${lx.tec_disp} (${lx.city} · BGY/M4)`,
    bre: `${lx.bre_disp} (20121 ${lx.city})`,
    pel: `${lx.pel_disp} (Forlanini 121)`,
    ber: `${lx.ber_disp} (${lx.bg_city} A4)`,
    vip62: `${lx.vip_disp} (San Siro M5)`,
  };
  const tag = labelByKey[key];
  return {
    sempione: `[${tag} · Parco Sempione & Torre Branca]`,
    garibaldi: `[${tag} · Porta Garibaldi, Moscova & Corso Como]`,
    citylife: `[${tag} · Portello 20F & Monumental Nave]`,
    fiftyfive: `[${tag} · 55 Milano & REPVBLIC Concierge]`,
    navigli: `[${tag} · Farini, Navigli & San Siro Arena]`,
    garda: `[${tag} · Darsena & Lake Garda Network]`,
    dress: `[${tag} · Smart-Chic Dress Code & Door Rules]`,
    male: `[${tag} · Male Group Balance & 100% Bottle Credit]`,
    closed: `[${tag} · Dec 31 Verified Closed Venues]`,
    concierge: `[${tag} · Official WhatsApp Booking Protocol]`,
    transit: `[${tag} · Metro M1-M5, Airports & Parking]`,
    terme: `[${tag} · Lake Garda & Alpine Spa Add-On]`,
  };
}

interface RenderedGuide {
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; content: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const BATCH_20261130_CACHE = new Map<string, RenderedGuide>();

export function getGsc20261130DisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  const lx = GSC_BATCH_20261130_LEX[locale] || GSC_BATCH_20261130_LEX.en;
  if (guideId === 'g-139') return sanitizeText(lx.tec_disp, locale);
  if (guideId === 'g-140') return sanitizeText(lx.bre_disp, locale);
  if (guideId === 'g-141') return sanitizeText(lx.pel_disp, locale);
  if (guideId === 'g-142') return sanitizeText(lx.ber_disp, locale);
  if (guideId === 'g-62') return sanitizeText(lx.vip_disp, locale);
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
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const filtered = baseFaqs
    .filter(([q, a]) => !/gattopardo|terrazza\s*21|duomo\s*21/i.test(`${q} ${a}`))
    .map(([q, a]): [string, string] => [
      q,
      a.replace(/300 EUR/g, `300 EUR (360 EUR ${ui.online})`),
    ]);
  const merged: Array<[string, string]> = [[firstQ, firstA], ...filtered];
  return merged.slice(0, 6).map(([q, a]) => ({
    question: sanitizeText(q, locale),
    answer: sanitizeText(a, locale),
  }));
}

function clarifyVoya300(raw: string, onlineLabel: string): string {
  return raw.replace(/300\s*EUR/g, `300 EUR (300 → 360 EUR ${onlineLabel})`);
}

function buildContextualSharedSections(
  key: BatchGuideKey,
  locale: LocaleCode,
  zoneLinksHtml: string,
  footerCtaHtml: string,
  includeTermeSection3 = false,
): [string, string, string, string, string] {
  const cl = getGuideContextualLeads(key, locale);
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const lx22 = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tp = TERME_PILLAR_35[locale] || TERME_PILLAR_35.en;
  const isBer = key === 'ber';

  const intro0 = isBer ? stripGattopardoIntroClause(cp.intro[0]) : cp.intro[0];
  const s2 = `<h3>${escapeHtml(cp.h3[3], locale)}</h3>
<p>${escapeHtml(cl.sempione, locale)} ${escapeHtml(intro0, locale)} ${escapeHtml(cp.sempioneBreraComo.justMeLead, locale)}</p>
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

  const s3LeadText = isBer
    ? `${clarifyVoya300(cp.gattopardoCitylife.voyaDetail, ui.online)} ${ui.voyaS3Note}`
    : `${cp.gattopardoCitylife.gattopardoDetail} ${cp.gattopardoCitylife.voyaDetail}`;
  const s3Heading1 = isBer ? ui.s3VoyaH3 : cp.h3[6];
  const fiftyFiveBody = (lx22.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail).replace(
    /(?:Il\s+)?Gattopardo/gi,
    'Sempione',
  );

  const s3 = `<h3>${escapeHtml(s3Heading1, locale)}</h3>
<p>${escapeHtml(cl.citylife, locale)} ${escapeHtml(s3LeadText, locale)}</p>
<h3>${escapeHtml(cp.h3[7], locale)}</h3>
<p>${escapeHtml(cl.fiftyfive, locale)} ${escapeHtml(fiftyFiveBody, locale)}</p>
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

  const dressClean = isBer
    ? cp.doorPolicyAndClosed.dressCodeDetail.replace(/(?:Il\s+)?Gattopardo(?:\s*,\s*|\s*،\s*|\s+و\s*)/gi, '')
    : cp.doorPolicyAndClosed.dressCodeDetail;
  const closedTableHtml = isBer
    ? buildClosedVenuesHtmlS3(locale)
    : sanitizeText(buildClosedVenuesHtml(locale), locale);
  const s5 = `<h3>${escapeHtml(cp.h3[12], locale)}</h3>
<p>${escapeHtml(cl.dress, locale)} ${escapeHtml(dressClean, locale)}</p>
<h3>${escapeHtml(cp.h3[13], locale)}</h3>
<p>${escapeHtml(cl.male, locale)} ${escapeHtml(cp.doorPolicyAndClosed.allMaleBottleDetail, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.doorPolicyAndClosed.checklist.map((c) => `<li>${escapeHtml(c, locale)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(cp.h3[14], locale)}</h3>
<p>${escapeHtml(cl.closed, locale)} ${escapeHtml(cp.doorPolicyAndClosed.closedAlertDetail, locale)}</p>
${closedTableHtml}`;

  const conciergeBody = isBer ? ui.s6FeeProtocol : cp.conciergeAndTransit.conciergeDetail;
  const tableLeadClean = isBer ? cp.overview.tableLead.replace(/,\s*Il Gattopardo/gi, '') : cp.overview.tableLead;
  const partnerMatrixHtml = isBer
    ? buildActivePartnerMatrixHtmlS3(locale)
    : sanitizeText(buildPartner18MatrixHtml(locale), locale);
  const s6 = `<h3>${escapeHtml(cp.h3[15], locale)}</h3>
<p>${escapeHtml(cl.concierge, locale)} ${escapeHtml(conciergeBody, locale)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${cp.conciergeAndTransit.steps.map((st) => `<li>${escapeHtml(st, locale)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(cp.h3[16], locale)}</h3>
<p>${escapeHtml(cl.transit, locale)} ${escapeHtml(cp.conciergeAndTransit.metroParkingDetail, locale)}</p>
<h3>${escapeHtml(cp.h3[17], locale)}</h3>
<p>${escapeHtml(cl.terme, locale)} ${escapeHtml(cp.conciergeAndTransit.termeCrossLink, locale)} ${escapeHtml(tableLeadClean, locale)}</p>
${partnerMatrixHtml}
${footerCtaHtml}`;

  return [s2, s3, s4, s5, s6];
}

// ─── 1. g-139 (NUOVA_GUIDA): DISCOTECA TECHNO MILANO 2026/2027 (PL dominant) ────
function renderDiscotecaTechno2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-139:${locale}`;
  const hit = BATCH_20261130_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261130_LEX[locale] || GSC_BATCH_20261130_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const tecGenre = genreUrl('techno', locale);
  const amnGuide = guideUrl('g-26', locale);
  const voltGuide = guideUrl('g-23', locale);
  const magGuide = guideUrl('g-35', locale);
  const supGuide = guideUrl('g-40', locale);
  const tecClubsGuide = guideUrl('g-134', locale);
  const tecNyeGuide = guideUrl('g-137', locale);
  const gateClub = clubUrl('gate-milano', locale);
  const magClub = clubUrl('magazzini-generali', locale);
  const amnNye = capodannoEventPath('capodanno-amnesia-milano', locale);
  const tunNye = capodannoEventPath('capodanno-tunnel-club-milano', locale);
  const supNye = capodannoEventPath('capodanno-superclub-milano-tortona', locale);
  const voltNye = clubUrl('volt-club-milano', locale) /* evento Capodanno ritirato: la scheda ha la nota «chiuso» */;
  const airportsGuide = guideUrl('g-115', locale);

  const technoSoundRoomsTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thWeeklyRef, tl.thStatus],
    [
      ['Amnesia Milano (Main Room + A.Lab)', 'Via Alfonso Gatto 14 · M4 Repetti (5 min Linate)', 'Peak-Time Techno, Tech-House & International Guests', '20-35 EUR Ticket · VIP 300-1.200 EUR', linkTag(amnGuide, tl.statusConfirmed, locale)],
      ['Tunnel Club Milano (Railway Arch)', 'Via G. B. Sammartini 30 · M2/M3 Centrale FS', 'Raw Techno, Underground Electronic & Live Sets', '15-25 EUR Ticket · Backstage 250-800 EUR', linkTag(tunNye, tl.statusConfirmed, locale)],
      ['Super Club Milano (Void Acoustics)', 'Via Tortona 27 · M2 Porta Genova (380 sqm)', 'Precision Void Sound, House & Electronic Showcases', '20-35 EUR Ticket · VIP 300-1.200 EUR', linkTag(supNye, tl.statusConfirmed, locale)],
      ['Tempio del Futuro Perduto & Gate Milano', 'Via Luigi Nono 9 (M5) & Via Valtellina 21 (Farini)', 'Industrial Hard/Raw Techno & Multi-Format Arena', '15-30 EUR · Xceed Official Link 0% Extra', linkTag(gateClub, tl.statusConfirmed, locale)],
      ['Magazzini Generali (1.200+ Warehouse)', 'Via Pietrasanta 16 · Ripamonti / M3 Lodi TIBB', 'Electronic Headliners & Mezzanine VIP Balcony', '20-35 EUR · NYE 2027 30/80 EUR + VIP', linkTag(magClub, tl.statusConfirmed, locale)],
      ['Volt Club Milano (Fri/Sat Regular Only)', 'Via Molino delle Armi 16 · M4 Vetra', 'Boutique Darkroom (Closed Dec 31, 2026)', '20-30 EUR Regular · 0 EUR Closed Dec 31', linkTag(voltNye, tl.statusClosed, locale)],
    ],
    locale,
    true,
  );

  const airportToTechnoTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thWeeklyRef, tl.thStatus],
    [
      ['Bergamo Orio al Serio (BGY) -> Milano Centrale', '50 min Shuttle Direct to Piazza Luigi di Savoia', '300 m Walk to Tunnel Club · M2/M3 to All Districts', linkTag(airportsGuide, tl.statusConfirmed, locale)],
      ['Milan Linate (LIN) -> Metro M4 Blue Line', '5 min to Repetti (Amnesia) · 16 min to Vetra (Volt)', 'Fastest Direct Metro to East & Central Sound Rooms', linkTag(amnNye, tl.statusConfirmed, locale)],
      ['Milan Malpensa (MXP) -> Garibaldi / Cadorna', '37 min Express Rail to M2 / M5 Night Interchange', 'Direct M5 to Monumentale (Tempio) & M2 to Tortona', linkTag(supGuide, tl.statusConfirmed, locale)],
      ['Backstage & DJ Console Bottle Service (6-12 pax)', '100% Credit Toward Spirits · Skip-the-Line Hostess', '250 - 1.200 EUR (20 percent Concierge & Tx Online/WA)', linkTag(vipTablesHubUrl(locale), tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.tec_h3, locale)}</h3>
<p>${escapeHtml(lx.tec_lead, locale)}</p>
<p>${escapeHtml(lx.tec_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${technoSoundRoomsTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${airportToTechnoTable}
<p>${linkTag(tecGenre, lx.tec_disp, locale)} · ${linkTag(tecClubsGuide, 'Milan Techno Clubs Overview', locale)} · ${linkTag(tecNyeGuide, 'Techno NYE 2027 Lineups', locale)} · ${linkTag(amnGuide, 'Amnesia Milano', locale)} · ${linkTag(voltGuide, 'Volt Club', locale)} · ${linkTag(magGuide, 'Magazzini Generali', locale)} · ${linkTag(supGuide, 'Super Club Void Acoustics', locale)} · ${linkTag(gateClub, 'Gate Milano', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('isola', locale), 'Isola, Farini & Centrale', locale)} · ${linkTag(zoneUrl('navigli', locale), 'Navigli & Tortona', locale)} · ${linkTag(zoneUrl('ripamonti', locale), 'Ripamonti & Mecenate', locale)} · ${linkTag(doorPolicyUrl(locale), 'Door Policy', locale)}.</p>`;
  const footerCta = `<p>${linkTag(tecGenre, lx.tec_disp, locale)} · ${linkTag(capodannoPath(locale), cp.conciergeAndTransit.nyeHubCta, locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('tec', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: sanitizeText(lx.tec_title, locale),
    excerpt: sanitizeText(lx.tec_exc, locale),
    sections: [
      { heading: sanitizeText(lx.tec_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.tec_faq_q, lx.tec_faq_a, cp.faqs, locale),
  };
  BATCH_20261130_CACHE.set(ck, out);
  return out;
}

// ─── 2. g-140 (NUOVA_GUIDA): BRERA LOCALI NOTTURNI MILANO 2026/2027 ────────────
function renderBreraLocaliNotturni2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-140:${locale}`;
  const hit = BATCH_20261130_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261130_LEX[locale] || GSC_BATCH_20261130_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const breraZone = zoneUrl('brera', locale);
  const comoZone = zoneUrl('corso-como', locale);
  const tcClub = clubUrl('the-club-milano', locale);
  const armClub = clubUrl('armani-prive-milano', locale);
  const phiClub = clubUrl('philipps-milano', locale);
  const carlClub = clubUrl('carlsberg-ol-milano', locale);
  const holClub = clubUrl('hollywood-club-milano', locale);
  const tcGuide = guideUrl('g-28', locale);
  const armGuide = guideUrl('g-22', locale);
  const phiGuide = guideUrl('g-126', locale);
  const carlGuide = guideUrl('g-125', locale);
  const holGuide = guideUrl('g-27', locale);
  const phiNye = capodannoEventPath('capodanno-philipps-milano', locale);
  const tcNye = capodannoEventPath('capodanno-the-club-milano', locale);

  const breraVenuesTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thWeeklyRef, tl.thStatus],
    [
      ['The Club Milano (Wed - Sun 23:30-05:00)', 'Corso Garibaldi 97 · M2 Moscova (Brera)', 'International House, Hip-Hop & Commercial Arena', '20-30 EUR List · VIP 250-1.500 EUR (#9 NYE)', linkTag(tcClub, tl.statusConfirmed, locale)],
      ['Armani/Privé Milano (Boutique Luxury)', 'Via Gastone Pisoni 1 · M3 Montenapoleone', 'Vocal House, Couture Lounge & Fashion Week Sets', 'VIP Tables 500-2.500 EUR · NYE 2027 TBA', linkTag(armClub, tl.statusTba, locale)],
      ["Philipp's Milano · The Plein Hotel", 'Via Daniele Manin 21 · Brera / Giardini Montanelli', 'A la Carte Dinner Show & Crystal Hall Clubbing', 'NYE 70/100 EUR · Gala 1.000-2.500 · VIP 1.000-10.000', linkTag(phiNye, tl.statusConfirmed, locale)],
      ['Carlsberg Øl Milano (Brick Vaults)', 'Bastioni di Porta Nuova 9 · M2 Moscova / Garibaldi', 'Singing Dinner & DJ Set until 03:00 (#6 Family NYE)', '25-45 EUR · NYE 75 EUR Adults / 40 EUR Kids U12', linkTag(carlClub, tl.statusConfirmed, locale)],
      ['Hollywood Rythmoteque & Corso Como 15', '400 m North of Brera via Corso Garibaldi (Open 7/7)', 'Celebrity Dancefloor, Hip-Hop, Reggaeton & House', '15-25 EUR List · VIP 250-1.600 EUR', linkTag(holClub, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const breraEveningTimelineTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thWeeklyRef, tl.thDressCode],
    [
      ['19:00 - 21:00 · Historic Brera Aperitivo', 'Via Fiori Chiari · Via Brera · Via Madonnina', '15 - 22 EUR Signature Cocktails & Gourmet Bites', tl.dressSmartChic],
      ['21:00 - 23:30 · Dinner Show & Fine Dining', "Via Solferino · Bastioni Porta Nuova 9 · Philipp's Manin 21", '45 - 120 EUR Dinner + Keep Table Options', tl.dressEveningElegance],
      ['23:30 - 05:00 · Velvet Privé & Bottle Service', 'The Club (Garibaldi 97) · Armani/Privé · Hollywood (7/7)', '250 - 2.500 EUR (100% Credit Toward Spirits)', tl.dressBlackTie],
      ['M2 Lanza / Moscova & 24h ZTL Border Parking', 'Parcheggio Pontaccio · Piazza XXV Aprile · Manin', '3 - 6 min Pedestrian Walk Without Entering ZTL Cams', tl.dressSmartChic],
    ],
    locale,
  );

  const s1 = `<h3>${escapeHtml(lx.bre_h3, locale)}</h3>
<p>${escapeHtml(lx.bre_lead, locale)}</p>
<p>${escapeHtml(lx.bre_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${breraVenuesTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${breraEveningTimelineTable}
<p>${linkTag(breraZone, lx.bre_disp, locale)} · ${linkTag(tcGuide, 'The Club Guide', locale)} · ${linkTag(armGuide, 'Armani/Privé Guide', locale)} · ${linkTag(phiGuide, "Philipp's Milano Guide", locale)} · ${linkTag(carlGuide, 'Carlsberg Øl Family NYE', locale)} · ${linkTag(holGuide, 'Hollywood Corso Como Guide', locale)} · ${linkTag(tcNye, 'The Club NYE 2027', locale)} · ${linkTag(phiClub, "Philipp's Club Profile", locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(breraZone, 'Brera & Moscova', locale)} · ${linkTag(comoZone, 'Corso Como & Porta Garibaldi', locale)} · ${linkTag(zoneUrl('duomo', locale), 'Duomo & Quadrilatero', locale)} · ${linkTag(zoneUrl('parco-sempione', locale), 'Parco Sempione', locale)}.</p>`;
  const footerCta = `<p>${linkTag(breraZone, lx.bre_disp, locale)} · ${linkTag(capodannoPath(locale), cp.conciergeAndTransit.nyeHubCta, locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('bre', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: sanitizeText(lx.bre_title, locale),
    excerpt: sanitizeText(lx.bre_exc, locale),
    sections: [
      { heading: sanitizeText(lx.bre_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.bre_faq_q, lx.bre_faq_a, cp.faqs, locale),
  };
  BATCH_20261130_CACHE.set(ck, out);
  return out;
}

// ─── 3. g-141 (NUOVA_GUIDA): PELLEDOCA MILANO MUSIC & CLUB 2027 ────────────────
function renderPelledocaMilano2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-141:${locale}`;
  const hit = BATCH_20261130_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261130_LEX[locale] || GSC_BATCH_20261130_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const pelClub = clubUrl('pelledoca-milano', locale);
  const pelNye = capodannoEventPath('capodanno-pelledoca-milano', locale);
  const dinGuide = guideUrl('g-60', locale);
  const partnerGuide = guideUrl('g-118', locale);
  const airportsGuide = guideUrl('g-115', locale);
  const fifClub = clubUrl('55-milano', locale);
  const pinClub = clubUrl('pineta-club-milano', locale);
  const jmClub = clubUrl('just-me-milano', locale);

  const pelledocaFormulasTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thWeeklyRef, tl.thDressCode, tl.thStatus],
    [
      ['Friday Singing Dinner Show & Club (20:30-04:30)', 'Viale Enrico Forlanini 121 · Parco Forlanini (23+)', 'Dinner Show from 35 EUR · Club from 20 EUR', tl.dressSmartChic, linkTag(pelClub, tl.statusConfirmed, locale)],
      ['Saturday Villa Dinner Show & Late Dance', 'Viale Enrico Forlanini 121 · M4 Blu Linate / Repetti', 'Dinner Show from 35 EUR · VIP Privé from 250 EUR', tl.dressEveningElegance, linkTag(pelClub, tl.statusConfirmed, locale)],
      ['VIP Privé Bottle Table (6-10 Guests)', 'Main Floor & Raised Villa Privé · Skip-the-Line', 'From 250 EUR (100% Bottle Credit)', tl.dressSmartChic, linkTag(pelClub, tl.statusConfirmed, locale)],
      ['NYE 2027 Gran Cenone di San Silvestro (31/12)', 'Surf & Turf, Fedeli Lobster Risotto, Irish Fillet & Volpi DOCG', '120 EUR Fixed Menu All-Inclusive (20:30)', tl.dressEveningElegance, linkTag(pelNye, tl.statusConfirmed, locale)],
      ['NYE 2027 Post-Midnight Club & VIP (00:30-05:00)', 'Commercial, Revival & House Countdown Dancefloor', 'Doors 00:30 · Entry & Tables via WhatsApp', tl.dressEveningElegance, linkTag(pelNye, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const eastMilanComparisonTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thNye2027, tl.thStatus],
    [
      ['Pelledoca Milano Music & Club', 'Viale Enrico Forlanini 121 · M4 Linate (Direct Parking)', 'Singing Dinner Show, Commercial, Revival & House', '120 EUR Official Gala Menu + 00:30 Club', linkTag(pelNye, tl.statusConfirmed, locale)],
      ['55 Milano (1.000 sqm Loft)', 'Via Piero della Francesca 55 · Sempione M5', 'Royal Apericena, Singing Dinner & Club', '160 EUR Gala · 100 Buffet · 30-50 Party', linkTag(fifClub, tl.statusConfirmed, locale)],
      ['Pineta Milano (Crystal Hall)', 'Via Messina 38 · Porta Garibaldi / M5 Cenisio', 'Luxury Dinner Show, House & Reggaeton Room', '160 EUR Gala · 40 Buffet · VIP 300+', linkTag(pinClub, tl.statusConfirmed, locale)],
      ['Just Me Milano Torre Branca (7/7)', 'Parco Sempione · Viale Luigi Camoens 2', 'Aperitif, Gatsby Dinner & International DJs', '300 EUR Gala · 80 Party · VIP 600+', linkTag(jmClub, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.pel_h3, locale)}</h3>
<p>${escapeHtml(lx.pel_lead, locale)}</p>
<p>${escapeHtml(lx.pel_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${pelledocaFormulasTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${eastMilanComparisonTable}
<p>${linkTag(pelClub, lx.pel_disp, locale)} · ${linkTag(pelNye, 'Pelledoca NYE 2027 Menu 120 EUR', locale)} · ${linkTag(dinGuide, 'Singing Dinner Show Milan Guide', locale)} · ${linkTag(partnerGuide, '18 Partner Nightclubs', locale)} · ${linkTag(airportsGuide, 'Linate M4 & Airport Access', locale)} · ${linkTag(vipTablesHubUrl(locale), 'VIP Tables', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('ripamonti', locale), 'Forlanini, Linate & East Milan', locale)} · ${linkTag(zoneUrl('duomo', locale), 'San Babila & Duomo (10 min via M4)', locale)} · ${linkTag(zoneUrl('parco-sempione', locale), 'Parco Sempione', locale)} · ${linkTag(genreUrl('commercial', locale), 'Commercial & House', locale)}.</p>`;
  const footerCta = `<p>${linkTag(pelClub, lx.pel_disp, locale)} · ${linkTag(pelNye, cp.conciergeAndTransit.nyeHubCta, locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('pel', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: sanitizeText(lx.pel_title, locale),
    excerpt: sanitizeText(lx.pel_exc, locale),
    sections: [
      { heading: sanitizeText(lx.pel_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.pel_faq_q, lx.pel_faq_a, cp.faqs, locale),
  };
  BATCH_20261130_CACHE.set(ck, out);
  return out;
}

// ─── 4. g-142 (POTENZIA 2026-12-08-s3): CAPODANNO BERGAMO & BRESCIA 2027 ────────
function renderCapodannoBergamo2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-142:${locale}`;
  const hit = BATCH_20261130_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261130_LEX[locale] || GSC_BATCH_20261130_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const pt = GSC_BATCH_20261208_S3_POTENZIA_LEX[locale] || GSC_BATCH_20261208_S3_POTENZIA_LEX.en;
  const ax = GSC_BATCH_20261208_S3_ADDENDUM_LEX[locale] || GSC_BATCH_20261208_S3_ADDENDUM_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const lombardiaCat = capodannoCategoryPath('capodanno-lombardia', locale);
  const bobNye = capodannoEventPath('capodanno-bergamo-setai-club-bobadilla', locale);
  const setaiNye = capodannoEventPath('capodanno-setai-club-bergamo', locale);
  const capoNye = capodannoEventPath('capodanno-capogiro-curno-bergamo', locale);
  const tikyNye = capodannoEventPath('capodanno-tiky-klub-seriate-bergamo', locale);
  const zeroNye = capodannoEventPath('capodanno-zero-club-bergamo', locale);
  const sirmNye = capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale);
  const qcSpNye = capodannoEventPath('capodanno-qc-terme-san-pellegrino', locale);
  const qiBresciaNye = capodannoEventPath('capodanno-qi-clubbing-brescia', locale);
  const num1BresciaNye = capodannoEventPath('capodanno-number-one-brescia', locale);
  const fenaroliNye = capodannoEventPath('capodanno-in-villa-borromeo-fenaroli-reale', locale);
  const cocoNye = capodannoEventPath('capodanno-lago-di-garda-sesto-senso-coco-beach', locale);
  const gardaNye = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const piazzaBgNye = capodannoEventPath('capodanno-piazza-vittorio-veneto-citta-alta-bergamo', locale);
  const piazzaBsNye = capodannoEventPath('capodanno-piazza-della-loggia-brescia', locale);
  const stopesceNye = capodannoEventPath('capodanno-stopesce-agrate-brianza', locale);
  const a4Guide = guideUrl('g-111', locale);
  const bresciaGuide = guideUrl('g-130', locale);
  const termeGuide = guideUrl('g-117', locale);
  const masterNye = capodannoCategoryPath('capodanno-2027', locale);

  const bergamoNyeVenuesTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thNye2027, tl.thStatus],
    [
      [
        `Bergamo & Brescia · ${lx.nye}`,
        'A4 Bergamo · Franciacorta · Brescia · Garda',
        pt.berRowHubDesc,
        `${ui.exempt0} · ${ui.fee20}`,
        linkTag(lombardiaCat, pt.lombardiaAnc, locale),
      ],
      [
        'Bobadilla Club Bergamo (Capodanno a Cortina)',
        'Via Pascolo 34, Dalmine (BG) · A4 Dalmine',
        pt.berRowBobMusic,
        pt.berRowBobRate,
        linkTag(bobNye, tl.statusConfirmed, locale),
      ],
      [
        'Setai Club Bergamo (Orio al Serio)',
        'Località Portico 21, Orio al Serio (BG) · 4m BGY/A4',
        pt.berRowSetaiMusic,
        pt.berRowSetaiRate,
        linkTag(setaiNye, tl.statusConfirmed, locale),
      ],
      [
        'Capogiro Joyclub Bergamo (25+)',
        'Via Trento 14, Curno (BG) · 8m A4 / SS671',
        pt.berRowCapoMusic,
        pt.berRowCapoRate,
        linkTag(capoNye, tl.statusConfirmed, locale),
      ],
      [
        'Tiky Klub Seriate & Zero Club Bergamo',
        'Via Nazionale 93 (Seriate) & Via Baschenis 9 (Centro)',
        pt.berRowTikyMusic,
        pt.berRowTikyRate,
        linkTag(tikyNye, tl.statusConfirmed, locale),
      ],
      [
        'Bolgia Osio Sopra & QC Terme San Pellegrino',
        'Via Vaccarezza 8 (Osio) & Val Brembana (BG)',
        pt.berRowBolgiaMusic,
        pt.berRowBolgiaRate,
        linkTag(qcSpNye, tl.statusTba, locale),
      ],
    ],
    locale,
    true,
  );

  const bergamoA4CorridorTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thNye2027, tl.thStatus],
    [
      [
        pt.berA4HubFormula,
        'Bergamo · Franciacorta · Brescia · Garda',
        pt.berA4HubNote,
        linkTag(lombardiaCat, pt.lombardiaAnc, locale),
      ],
      [
        pt.berA4CittaAlta,
        'Città Alta & Piazza Vittorio Veneto -> Orio / Dalmine',
        pt.berA4CittaAltaRate,
        linkTag(zeroNye, tl.statusConfirmed, locale),
      ],
      [
        pt.berA4WestFormula,
        'StoPesce Agrate (99 → 118,80) · Just Me (300/80) · Voya 20F (300 → 360)',
        pt.berA4WestRate,
        linkTag(masterNye, tl.statusConfirmed, locale),
      ],
      [
        pt.berA4EastFormula,
        'Qi Erbusco · Number One · Villa Fenaroli · Terme Sirmione (198 EUR)',
        pt.berA4EastRate,
        linkTag(sirmNye, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const bergamoBresciaClubsGalas2027Table = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thNye2027, tl.thStatus],
    [
      [
        `Hub Lombardia · Bergamo & Brescia`,
        'A4 Bergamo · Franciacorta · Brescia · Garda',
        pt.berRowHubDesc,
        '0 - 198+ EUR',
        linkTag(lombardiaCat, pt.lombardiaAnc, locale),
      ],
      [
        'Qi Clubbing Franciacorta (Erbusco BS)',
        "Via dell'Industria 83 · 2 min A4 Rovato",
        pt.berT3Qi,
        `WhatsApp +39 351 912 7047`,
        linkTag(qiBresciaNye, tl.statusConfirmed, locale),
      ],
      [
        'Number One Corte Franca (BS)',
        'Via Provinciale 1/B · Franciacorta / Iseo',
        pt.berT3Num1,
        `WhatsApp +39 351 912 7047`,
        linkTag(num1BresciaNye, tl.statusConfirmed, locale),
      ],
      [
        'Villa Fenaroli Palace Hotel (Rezzato BS)',
        'Via Giuseppe Mazzini 14, Rezzato (BS)',
        pt.berT3Fenaroli,
        ax.berFenaroliPendingRate,
        linkTag(fenaroliNye, tl.statusBenchmark, locale),
      ],
      [
        'Coco Beach / Sesto Senso (Lonato BS)',
        'Lonato del Garda (BS) · A4 Desenzano',
        pt.berT3Coco,
        `15-25 EUR ${ui.club} · 120-150 EUR ${ui.gala}`,
        linkTag(cocoNye, tl.statusConfirmed, locale),
      ],
      [
        'JustMe Garda Lake (Lonato BS)',
        'Via Lavagnone 13, Lonato del Garda (BS)',
        pt.berT3Garda,
        `20/70/130 → 24/84/156 EUR (${ui.online})`,
        linkTag(gardaNye, tl.statusConfirmed, locale),
      ],
      [
        'StoPesce Agrate Brianza (A4 -> Milano)',
        'Via Archimede 8, Agrate Brianza (MB)',
        pt.berT3Stopesce,
        `99 → 118,80 / 45 → 54 EUR (${ui.online})`,
        linkTag(stopesceNye, tl.statusConfirmed, locale),
      ],
      [
        'Piazze Bergamo & Brescia (Loggia / Città Alta)',
        'Piazza Vittorio Veneto (BG) & Piazza Loggia (BS)',
        pt.berT3Piazze,
        '0 EUR',
        `${linkTag(piazzaBgNye, 'BG', locale)} · ${linkTag(piazzaBsNye, 'BS', locale)}`,
      ],
    ],
    locale,
    true,
  );

  const bergamoBresciaDinnerClubSchedule2027Table = makeTable(
    [ax.ber_t4_th1, ax.ber_t4_th2, ax.ber_t4_th3, ax.ber_t4_th4, tl.thStatus],
    [
      [
        ax.ber_t4_r1_c1,
        ax.ber_t4_r1_c2,
        ax.ber_t4_r1_c3,
        ax.ber_t4_r1_c4,
        linkTag(lombardiaCat, pt.lombardiaAnc, locale),
      ],
      [
        'Bobadilla Club Dalmine (Capodanno a Cortina)',
        'A4 Dalmine · 3 min',
        ax.ber_t4_r2_c3,
        ax.ber_t4_r2_c4,
        linkTag(bobNye, tl.statusConfirmed, locale),
      ],
      [
        'Setai Orio BGY · Capogiro Curno (25+) · Tiky · Zero',
        'A4 Bergamo / Seriate · 4-10 min',
        ax.ber_t4_r3_c3,
        ax.ber_t4_r3_c4,
        linkTag(setaiNye, tl.statusConfirmed, locale),
      ],
      [
        'Qi Erbusco · Number One · Villa Fenaroli Rezzato',
        'A4 Rovato / Brescia Est',
        ax.ber_t4_r4_c3,
        ax.ber_t4_r4_c4,
        linkTag(qiBresciaNye, tl.statusBenchmark, locale),
      ],
      [
        'JustMe Garda Lake · Coco Beach · Terme di Sirmione',
        'A4 Desenzano / Sirmione',
        ax.ber_t4_r5_c3,
        ax.ber_t4_r5_c4,
        linkTag(gardaNye, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.ber_h3, locale)}</h3>
<p>${escapeHtml(pt.ber_p1_pre, locale)} ${linkTag(lombardiaCat, pt.lombardiaAnc, locale)} ${escapeHtml(pt.ber_p1_post, locale)} ${escapeHtml(pt.ber_lead, locale)}</p>
<p>${escapeHtml(pt.ber_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${bergamoNyeVenuesTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${bergamoA4CorridorTable}
<h3>${escapeHtml(pt.ber_h3_t3, locale)}</h3>
<p>${escapeHtml(pt.ber_p_t3, locale)}</p>
${bergamoBresciaClubsGalas2027Table}
<h3>${escapeHtml(ax.ber_add_h3, locale)}</h3>
<p>${escapeHtml(ax.ber_add_p1_pre, locale)} ${linkTag(lombardiaCat, pt.lombardiaAnc, locale)} ${escapeHtml(ax.ber_add_p1_post, locale)}</p>
${bergamoBresciaDinnerClubSchedule2027Table}
<p>${linkTag(lombardiaCat, pt.lombardiaAnc, locale)} · ${linkTag(bobNye, 'Bobadilla 2027', locale)} · ${linkTag(setaiNye, 'Setai Bergamo', locale)} · ${linkTag(capoNye, 'Capogiro Curno', locale)} · ${linkTag(tikyNye, 'Tiky Seriate', locale)} · ${linkTag(zeroNye, 'Zero Bergamo', locale)} · ${linkTag(qiBresciaNye, 'Qi Erbusco', locale)} · ${linkTag(num1BresciaNye, 'Number One', locale)} · ${linkTag(a4Guide, pt.berAncA4Guide, locale)} · ${linkTag(bresciaGuide, pt.berAncBresciaGuide, locale)} · ${linkTag(termeGuide, pt.berAncTermeGuide, locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(lombardiaCat, pt.lombardiaAnc, locale)} · ${linkTag(a4Guide, pt.berAncA4Guide, locale)} · ${linkTag(zoneUrl('corso-como', locale), 'Porta Garibaldi & Centrale', locale)} · ${linkTag(zoneUrl('parco-sempione', locale), 'Parco Sempione', locale)} · ${linkTag(masterNye, pt.berAncAllNye, locale)}.</p>`;
  const footerCta = `<p>${linkTag(lombardiaCat, pt.lombardiaAnc, locale)} · ${linkTag(masterNye, cp.conciergeAndTransit.nyeHubCta, locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('ber', locale, zoneLinks, footerCta, true);

  const out: RenderedGuide = {
    title: sanitizeText(lx.ber_title, locale),
    excerpt: sanitizeText(lx.ber_exc, locale),
    sections: [
      { heading: sanitizeText(lx.ber_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(pt.ber_faq_q, `${pt.ber_faq_a} ${ax.ber_add_faq_note}`, cp.faqs, locale),
  };
  BATCH_20261130_CACHE.set(ck, out);
  return out;
}

// ─── 5. g-62 (POTENZIA): VIP MILAN & DOPO-PARTITA AC MILAN SAN SIRO 2027 ────────
function renderVipMilanSanSiroGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-62:${locale}`;
  const hit = BATCH_20261130_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261130_LEX[locale] || GSC_BATCH_20261130_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const fbHub = footballHubUrl(locale);
  const vipHub = vipTablesHubUrl(locale);
  const ariaClub = clubUrl('aria-club-milano', locale);
  const voyaClub = clubUrl('voya-rooftop-milan', locale);
  const fifClub = clubUrl('55-milano', locale);
  const jmClub = clubUrl('just-me-milano', locale);
  const pinClub = clubUrl('pineta-club-milano', locale);
  const holClub = clubUrl('hollywood-club-milano', locale);
  const phiClub = clubUrl('philipps-milano', locale);
  const vipTablesGuide = guideUrl('g-vip-tables', locale);
  const dressGuide = guideUrl('g-dress-code', locale);

  const sanSiroVipClubsTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thWeeklyRef, tl.thStatus],
    [
      ['1. Aria Club Milano (150m from San Siro)', 'Piazzale dello Sport 14 · M5 San Siro Stadio', 'Winter Special Events, Commercial, House & NYE 2027', tl.ariaRates, linkTag(ariaClub, tl.statusConfirmed, locale)],
      ['2. Voya Rooftop 20° Piano (Beside Casa Milan)', 'Viale Achille Papa 30 · 3 Stops M5 Portello (85m)', ' Panoramic Dinner, Vocal House & Sky Privé', tl.voyaRates, linkTag(voyaClub, tl.statusConfirmed, locale)],
      ['3. 55 Milano (1.000 sqm Loft & Terrace)', 'Via Piero della Francesca 55 · M5 Gerusalemme (8m)', 'Royal Apericena, Dinner Show & Midnight Club', tl.fiftyFiveRates, linkTag(fifClub, tl.statusConfirmed, locale)],
      ['4. Just Me Milano Torre Branca (Open 7/7)', 'Parco Sempione · Tue/Wed Champions & Sun Serie A', 'International DJs, Hip-Hop, House & Gazebo Privé', tl.justMeRates, linkTag(jmClub, tl.statusBenchmark, locale)],
      ['5. Pineta Milano (11 min via M5 Cenisio)', 'Via Messina 38 · Direct M5 Purple Metro Line', 'Crystal Hall Dinner Show, House & Urban Room', tl.pinetaRates, linkTag(pinClub, tl.statusConfirmed, locale)],
      ["6. Hollywood Corso Como (7/7) & Philipp's", 'Corso Como 15 (M5 Garibaldi) & Via Manin 21', 'Celebrity Lounge, Fashion Crowd & Bottle Parade', '250 - 2.500+ EUR (100% Bottle Credit)', linkTag(holClub, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const matchdayVipProtocolTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thWeeklyRef, tl.thDressCode],
    [
      ['Late-Arrival VIP Table Hold (Until 01:00-01:30)', 'For 20:45 Serie A & Champions League Kickoffs', 'Guaranteed Booth Protection via WhatsApp Concierge', tl.dressSmartChic],
      ['Midweek Tue / Wed / Sun Night Fixtures', 'Just Me Torre Branca (7/7) & Hollywood Corso Como (7/7)', '250 - 1.500 EUR 100% Bottle Credit Open Every Night', tl.dressEveningElegance],
      ['Post-Match Attire Rule (No Jerseys / Scarves)', 'Smart Casual / Shirt Required at VIP Club Doors', 'Leave Stadium Merchandise in Car or Hotel Room', tl.dressBlackTie],
      ['Transparent Partner Booking Channel', 'Official Xceed Link / Bank Transfer = 0% Extra Fee', '20 percent Concierge & Tx on Site Checkout / WA Link', tl.dressSmartChic],
    ],
    locale,
  );

  const s1 = `<h3>${escapeHtml(lx.vip_h3, locale)}</h3>
<p>${escapeHtml(lx.vip_lead, locale)}</p>
<p>${escapeHtml(lx.vip_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${sanSiroVipClubsTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${matchdayVipProtocolTable}
<p>${linkTag(fbHub, 'San Siro Match Afterparty Finder', locale)} · ${linkTag(vipHub, 'VIP Tables Milan Hub', locale)} · ${linkTag(vipTablesGuide, 'VIP Table Prices & Minimum Spend', locale)} · ${linkTag(dressGuide, 'Milan Club Dress Code', locale)} · ${linkTag(phiClub, "Philipp's Milano", locale)} · ${linkTag(clubsHubUrl(locale), 'All Milan Clubs', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('san-siro', locale), 'San Siro Stadium District', locale)} · ${linkTag(zoneUrl('citylife-portello', locale), 'Portello & Casa Milan', locale)} · ${linkTag(zoneUrl('parco-sempione', locale), 'Parco Sempione', locale)} · ${linkTag(zoneUrl('corso-como', locale), 'Porta Garibaldi & Corso Como', locale)}.</p>`;
  const footerCta = `<p>${linkTag(fbHub, lx.vip_disp, locale)} · ${linkTag(vipHub, 'VIP Tables', locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('vip62', locale, zoneLinks, footerCta, false);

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
  BATCH_20261130_CACHE.set(ck, out);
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
    dateModified: id === 'g-142' ? '2026-12-08' : '2026-11-30',
    image: heroImage,
  };
}

export function applyGscGuidesBatch20261130(guidesList: Guide[]): void {
  const newSpecs: Array<{
    id: string;
    renderer: (loc: LocaleCode) => RenderedGuide;
    genres: MusicGenre[];
    hero: string;
  }> = [
    {
      id: 'g-139',
      renderer: renderDiscotecaTechno2027Guide,
      genres: [MusicGenre.TECHNO, MusicGenre.HOUSE],
      hero: '/images/seo-events/master/amnesia-milano-03.webp',
    },
    {
      id: 'g-140',
      renderer: renderBreraLocaliNotturni2027Guide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.HIP_HOP],
      hero: '/images/guides-editorial/the-club-brera.webp',
    },
    {
      id: 'g-141',
      renderer: renderPelledocaMilano2027Guide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC],
      hero: '/images/neutri/pelledoca-milano.webp',
    },
    {
      id: 'g-142',
      renderer: renderCapodannoBergamo2027Guide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.TECHNO],
      hero: '/images/neutri/venues-bergamo-brescia-setai-club-bergamo.webp',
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
          '2026-11-30',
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
      id: 'g-62',
      renderer: renderVipMilanSanSiroGuide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.HIP_HOP],
      hero: '/images/guides-editorial/aria-garden.webp',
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
