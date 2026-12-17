import Link from '@/components/LocalizedLink';
import type { CapodannoEventItem } from '@/lib/capodannoEvents';
import { capodannoCategoryPath, capodannoEventPath } from '@/lib/capodanno/routes';
import { localizeInternalHref } from '@/lib/i18n/localizedSlugs35';
import type { LocaleCode } from '@/lib/i18n/locales';
import {
  buildCapodannoPillarStats,
  type CapodannoPillarStats,
  type CapodannoPillarTypeKey,
  type CapodannoPillarTypeRow,
} from '@/lib/capodanno/pillarMilano2027';

/**
 * Guida editoriale della pagina pilastro «Capodanno Milano 2027» (solo italiano).
 * Risponde alle domande che Google mostra sulla ricerca di testa con numeri e
 * prezzi calcolati dagli stessi dati delle schede evento. Nessuna card evento:
 * le card restano nei caroselli `HumanEventCarousel` del catalogo.
 */

const TYPE_COPY_IT: Readonly<Record<CapodannoPillarTypeKey, { label: string; note: string; faq: string }>> = {
  discoteche: { label: 'Discoteche e club', note: 'ingresso dopo mezzanotte con drink, oppure cena e pista nello stesso locale', faq: 'discoteche e club' },
  cenone: { label: 'Cenone di Capodanno', note: 'cena al tavolo o a buffet e brindisi di mezzanotte nello stesso locale', faq: 'cenoni' },
  rooftop: { label: 'Rooftop e terrazze', note: 'cena o festa in alto, con la città sotto', faq: 'rooftop e terrazze' },
  piazza: { label: 'In piazza, gratis', note: 'concerti e fuochi all’aperto, senza biglietto', faq: 'piazze gratis' },
  over30: { label: 'Over 30 e over 40', note: 'serate pensate per un pubblico adulto', faq: 'serate over 30 e over 40' },
  techno: { label: 'Techno ed elettronica', note: 'club e DJ di musica elettronica', faq: 'techno ed elettronica' },
  famiglie: { label: 'Con i bambini', note: 'cenoni adatti alle famiglie, alcuni con menu per bambini', faq: 'serate con i bambini' },
  latino: { label: 'Latino, reggaeton e hip hop', note: 'sale dedicate e DJ urban', faq: 'latino, reggaeton e hip hop' },
  montagna: { label: 'In montagna', note: 'baite e club d’alta quota sulle Alpi', faq: 'montagna' },
};

function eur(value: number): string {
  return value === 0 ? 'gratis' : `${value} €`;
}

function typeHref(row: CapodannoPillarTypeRow): string {
  if (row.categoryId) return capodannoCategoryPath(row.categoryId, 'it');
  if (row.key === 'montagna') return localizeInternalHref('/it/alps-apres-ski', 'it' as LocaleCode);
  return row.examples[0] ? capodannoEventPath(row.examples[0].slug, 'it') : capodannoCategoryPath('capodanno-lombardia', 'it');
}

function shortName(ev: CapodannoEventItem): string {
  return ev.category === 'piazza' ? ev.venueName.replace(/^Capodanno in /, '').replace(/, Milano$/, '') : ev.venueName;
}

function EventLinks({ items, prices }: { items: readonly CapodannoEventItem[]; prices?: readonly number[] }) {
  return (
    <>
      {items.map((ev, idx) => (
        <span key={ev.slug}>
          {idx > 0 && (idx === items.length - 1 ? ' e ' : ', ')}
          <Link href={capodannoEventPath(ev.slug, 'it')} prefetch={false} className="underline decoration-[#EAE3D5]/45 underline-offset-2 hover:text-[#FFFFFF]">
            {shortName(ev)}
          </Link>
          {prices && prices[idx] !== undefined ? ` a ${eur(prices[idx])}` : null}
        </span>
      ))}
    </>
  );
}

export function getCapodannoPillarFaqsIt(stats: CapodannoPillarStats): Array<{ q: string; a: string }> {
  const typeSummary = stats.types
    .map((row) => `${TYPE_COPY_IT[row.key].faq} (${row.count})`)
    .join(', ');
  const cheapest = stats.budget.slice(0, 3).map((ev) => `${ev.venueName} da ${eur(ev.priceFromEur)}`).join(', ');
  const squares = stats.freeSquaresMilan.map(shortName).join(', ');
  const faqs: Array<{ q: string; a: string }> = [
    {
      q: 'Dove posso trovare un pacchetto Capodanno 2027 a Milano?',
      a: `In questa pagina: ogni scheda evento ha la tabella delle formule a prezzo fisso (cena con ingresso, tavolo con bottiglia, solo discoteca). A Milano ${stats.dinners.length} locali espongono il prezzo del cenone. Si paga con carta sul sito: al prezzo di listino si aggiunge il 20% di Servizio di Conciergerie & Transaction Fees.`,
    },
    {
      q: 'Che idee ci sono per il Capodanno a Milano?',
      a: `Tra le serate con il prezzo già pubblicato ci sono ${typeSummary}; molte stanno in più di un gruppo. Con i filtri del catalogo le restringi per zona, musica, pubblico e spesa.`,
    },
  ];
  if (stats.budget.length > 0) {
    faqs.push({
      q: 'Come si festeggia il Capodanno a Milano spendendo poco?',
      a: `La piazza è gratis${squares ? ` (${squares})` : ''}. Tra le serate al chiuso, i listini più bassi sono ${cheapest}. Il cenone nello stesso locale costa di più dell’ingresso.`,
    });
  }
  if (stats.dinners.length > 0 && stats.dinnerMedianEur !== null) {
    const first = stats.dinners[0];
    const last = stats.dinners[stats.dinners.length - 1];
    faqs.push({
      q: 'Quanto costa un cenone di Capodanno a Milano?',
      a: `A Milano il cenone, servito o a buffet, parte dai ${eur(first.priceEur)} di ${first.event.venueName} e arriva ai ${eur(last.priceEur)} di ${last.event.venueName}; metà dei ${stats.dinners.length} cenoni con prezzo esposto costa ${stats.dinnerMedianEur} € o meno. Bevande, ingresso in sala e orari cambiano da locale a locale: li trovi nella scheda di ciascuno.`,
    });
  }
  return faqs;
}

export default function CapodannoPillarGuideIt({ events }: { events: readonly CapodannoEventItem[] }) {
  const stats = buildCapodannoPillarStats(events);
  const dinners = stats.dinners;
  const cheapDinnerRows = dinners.slice(0, 3);
  const premiumDinnerRows = dinners.length >= 6 ? dinners.slice(-3).toReversed() : [];
  const budget = stats.budget.slice(0, 8);

  return (
    <section
      id="guida-capodanno-milano-2027"
      data-capodanno-pillar-guide="it"
      className="mt-14 border-t border-[#F6F1E7]/18 pt-10"
    >
      <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#EAE3D5]">
        Guida alla scelta · {stats.bookableCount} serate del 31 in vendita online
      </p>
      <h2 className="mt-1.5 font-display text-2xl font-bold uppercase text-[#F6F1E7] sm:text-4xl">
        Capodanno a Milano 2027: come scegliere la serata giusta
      </h2>
      <div className="mt-3 max-w-4xl space-y-3 text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
        <p>
          A Milano la notte del 31 dicembre si passa in quattro modi: seduti a un cenone, in pista, su una
          terrazza o in piazza con il naso all’insù. In questa pagina ci sono {stats.openCount} eventi di
          Capodanno: per {stats.bookableCount} serate del 31 il prezzo è già pubblicato e si paga online, per
          le altre il listino si chiede al concierge. I prezzi qui sotto sono quelli di listino delle schede dei
          locali e cambiano insieme a loro.
        </p>
      </div>

      <h3 id="idee-capodanno-milano" className="mt-9 scroll-mt-24 font-display text-xl font-bold text-[#F6F1E7] sm:text-2xl">
        Idee per il Capodanno a Milano, per tipo di serata
      </h3>
      <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
        Se non sai da dove partire, scegli prima il tipo di notte e poi il quartiere. Ogni riga porta alla
        pagina con tutte le serate di quel tipo.
      </p>
      <div className="mt-4 overflow-x-auto border border-[#F6F1E7]/16">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="sr-only">Serate di Capodanno 2027 a Milano per tipo, numero e prezzo di partenza</caption>
          <thead className="bg-[#141311] font-mono text-[11px] uppercase tracking-wider text-[#EAE3D5]">
            <tr>
              <th scope="col" className="px-4 py-3">Tipo di serata</th>
              <th scope="col" className="px-4 py-3">Serate</th>
              <th scope="col" className="px-4 py-3">Da</th>
              <th scope="col" className="px-4 py-3">Per esempio</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F6F1E7]/10 text-[#D8CFC0]">
            {stats.types.map((row) => (
              <tr key={row.key} data-pillar-type={row.key}>
                <th scope="row" className="px-4 py-3 align-top font-semibold text-[#F6F1E7]">
                  <Link href={typeHref(row)} prefetch={false} className="underline decoration-[#25D366]/70 underline-offset-2 hover:text-[#FFFFFF]">
                    {TYPE_COPY_IT[row.key].label}
                  </Link>
                  <span className="mt-0.5 block text-xs font-normal text-[#A89F90]">{TYPE_COPY_IT[row.key].note}</span>
                </th>
                <td className="px-4 py-3 align-top font-mono">{row.count}</td>
                <td className="px-4 py-3 align-top font-mono">
                  {row.minPriceEur === null ? 'su richiesta' : eur(row.minPriceEur)}
                </td>
                <td className="px-4 py-3 align-top">
                  {row.examples.length > 0 ? <EventLinks items={row.examples} /> : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 id="pacchetto-capodanno-milano" className="mt-9 scroll-mt-24 font-display text-xl font-bold text-[#F6F1E7] sm:text-2xl">
        Dove trovare un pacchetto Capodanno 2027 a Milano
      </h3>
      <div className="mt-2 max-w-4xl space-y-3 text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
        <p>
          Qui un pacchetto è una formula a prezzo fisso: cena (al tavolo o a buffet) con ingresso in sala e brindisi, tavolo
          con bottiglia, oppure solo discoteca con un drink. Ogni scheda evento ha la sua tabella delle formule,
          con cosa è incluso e a che ora si entra. A Milano {stats.dinners.length} locali espongono il prezzo del
          cenone.
        </p>
        <p>
          Si paga con carta direttamente sul sito; al checkout compaiono anche i pagamenti a rate, quando
          l’importo lo permette. Al prezzo di listino si aggiunge il 20% di Servizio di Conciergerie &amp;
          Transaction Fees e la conferma arriva per email. Per gruppi o richieste particolari scrivi al
          concierge prima di pagare.
        </p>
      </div>

      {budget.length > 0 && (
        <>
          <h3 id="capodanno-milano-economico" className="mt-9 scroll-mt-24 font-display text-xl font-bold text-[#F6F1E7] sm:text-2xl">
            Capodanno a Milano economico: le serate sotto i 50 €
          </h3>
          <div className="mt-2 max-w-4xl space-y-3 text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
            {stats.freeSquaresMilan.length > 0 && (
              <p>
                Il Capodanno che costa meno resta quello all’aperto, gratis e senza biglietto:{' '}
                <EventLinks items={stats.freeSquaresMilan} />.
              </p>
            )}
            <p>Se vuoi un tetto sopra la testa e una pista, queste sono le serate con l’ingresso più basso in città:</p>
          </div>
          <ul className="mt-3 grid max-w-4xl grid-cols-1 gap-x-8 gap-y-1.5 text-sm text-[#D8CFC0] sm:grid-cols-2 sm:text-base">
            {budget.map((ev) => (
              <li key={ev.slug} className="flex items-baseline justify-between gap-3 border-b border-[#F6F1E7]/8 py-1.5">
                <Link href={capodannoEventPath(ev.slug, 'it')} prefetch={false} className="underline decoration-[#EAE3D5]/45 underline-offset-2 hover:text-[#FFFFFF]">
                  {ev.venueName}
                </Link>
                <span className="shrink-0 font-mono text-[#EAE3D5]">da {eur(ev.priceFromEur)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
            Sono prezzi d’ingresso o della prima formula: nello stesso locale il cenone costa di più. Le altre
            serate a buon prezzo sono nel{' '}
            <Link href={capodannoCategoryPath('capodanno-economico-low-cost-milano', 'it')} prefetch={false} className="underline decoration-[#25D366]/70 underline-offset-2 hover:text-[#FFFFFF]">
              Capodanno low cost a Milano
            </Link>
            .
          </p>
        </>
      )}

      {dinners.length > 0 && stats.dinnerMedianEur !== null && (
        <>
          <h3 id="cenone-capodanno-milano" className="mt-9 scroll-mt-24 font-display text-xl font-bold text-[#F6F1E7] sm:text-2xl">
            Cenone di Capodanno a Milano: quanto costa
          </h3>
          <div className="mt-2 max-w-4xl space-y-3 text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
            <p>
              Tra i {dinners.length} cenoni di Milano con prezzo esposto il listino parte da{' '}
              {eur(dinners[0].priceEur)} e metà costa {stats.dinnerMedianEur} € o meno. Nella fascia più
              accessibile ci sono <EventLinks items={cheapDinnerRows.map((d) => d.event)} prices={cheapDinnerRows.map((d) => d.priceEur)} />
              {premiumDinnerRows.length > 0 ? (
                <>
                  ; in quella alta, con vista o servizio da ristorante,{' '}
                  <EventLinks items={premiumDinnerRows.map((d) => d.event)} prices={premiumDinnerRows.map((d) => d.priceEur)} />
                </>
              ) : null}
              .
            </p>
            <p>
              Prima di scegliere guarda tre cose nella scheda: se le bevande sono incluse, se dopo cena resti
              nella stessa sala per ballare e fino a che ora. Con i bambini conviene partire dal{' '}
              <Link href={capodannoCategoryPath('capodanno-famiglie-bambini-milano', 'it')} prefetch={false} className="underline decoration-[#25D366]/70 underline-offset-2 hover:text-[#FFFFFF]">
                Capodanno per famiglie
              </Link>
              ; per una cena a due, dal{' '}
              <Link href={capodannoCategoryPath('capodanno-coppie-romantico-milano', 'it')} prefetch={false} className="underline decoration-[#25D366]/70 underline-offset-2 hover:text-[#FFFFFF]">
                Capodanno romantico
              </Link>
              .
            </p>
          </div>
        </>
      )}

      {stats.outsideMilan > 0 && (
        <>
          <h3 id="capodanno-fuori-milano" className="mt-9 scroll-mt-24 font-display text-xl font-bold text-[#F6F1E7] sm:text-2xl">
            Fuori Milano: Lombardia, laghi e montagna
          </h3>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
            Chi preferisce uscire dalla città ha {stats.outsideMilan} serate nell’hinterland, a Bergamo, Brescia e
            Como, sui laghi e sulle Alpi, più {stats.freeSquaresLombardy} piazze con i fuochi nei capoluoghi. Le trovi nel{' '}
            <Link href={capodannoCategoryPath('capodanno-lombardia', 'it')} prefetch={false} className="underline decoration-[#25D366]/70 underline-offset-2 hover:text-[#FFFFFF]">
              Capodanno in Lombardia
            </Link>{' '}
            e, per sci e baite, nel{' '}
            <Link href={localizeInternalHref('/it/alps-apres-ski', 'it' as LocaleCode)} prefetch={false} className="underline decoration-[#25D366]/70 underline-offset-2 hover:text-[#FFFFFF]">
              Capodanno in montagna
            </Link>
            .
          </p>
        </>
      )}
    </section>
  );
}
