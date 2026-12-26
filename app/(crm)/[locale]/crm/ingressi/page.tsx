import type { Metadata } from 'next';
import CrmNav from '@/components/crm/CrmNav';
import LeadView from './LeadView';
import TablesView from './TablesView';
import CrmSubmitButton from '@/components/crm/CrmSubmitButton';
import { requireCrmServerSession } from '@/lib/crmAuthVault';
import { INGRESSI_EVENTS, awaitsName, bottleGroups, doorPin, findEvent, ingressiStats, loadIngressi, nameKey, paysAtDoor, tableBookings, ticketStatusLabel, womenLimits, type Ticket } from '@/lib/ingressi';
import { cancelTicketAction, undoCheckInAction } from './actions';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;
export const metadata: Metadata = {
  title: 'Lead, tavoli e QR | Nightlife Milan CRM',
  robots: { index: false, follow: false, nocache: true },
};

const VIEWS = [
  ['lista', 'Lista e QR'],
  ['tavoli', 'Tavoli'],
  ['lead', 'Lead da moduli'],
] as const;

const FILTERS = [
  ['tutti', 'Tutti'],
  ['venuti', 'Venuti'],
  ['non-venuti', 'Non venuti'],
  ['invitati', 'Invitati, non hanno risposto'],
  ['dal-sito', 'Registrate dal sito'],
  ['bottiglia', 'Gruppi di donne con bottiglia'],
  ['alla-porta', 'Pagano all’ingresso'],
  ['da-pagare', 'Da pagare online'],
  ['annullati', 'Annullati'],
] as const;
const PAGE = 200;

const kind = (t: Ticket) => t.table || (t.sex === 'D' ? 'Donna, gratis con drink' : t.sex === 'U' ? 'Uomo' : t.payment ? 'Ingresso' : 'Donna o uomo da definire');
const persone = (n: number) => `${n} ${n === 1 ? 'persona' : 'persone'}`;

export default async function IngressiPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  await requireCrmServerSession(locale);
  const query = await searchParams;
  const crmPath = locale === 'en' ? '/crm' : `/${locale}/crm`;
  const view = VIEWS.find(([id]) => id === query.v)?.[0] || 'lista';
  const event = (view !== 'lead' && findEvent(query.e)) || INGRESSI_EVENTS[0];
  const filter = FILTERS.find(([id]) => id === query.f)?.[0] || 'tutti';
  const q = typeof query.q === 'string' ? query.q.slice(0, 80) : '';
  const { tickets, entries } = await loadIngressi(event);
  const stats = ingressiStats(tickets, entries);
  const tables = tableBookings(event, tickets, entries);
  const toCollect = tables.filter((t) => t.state === 'da_pagare').length;
  const needle = nameKey(q);
  const digits = q.replace(/\D/g, '');
  const rows = tickets
    .filter((t) => {
      const inside = Boolean(entries[t.code]);
      if (filter === 'venuti' && !inside) return false;
      if (filter === 'non-venuti' && (inside || t.status !== 'valido')) return false;
      if (filter === 'invitati' && !t.invite) return false;
      if (filter === 'dal-sito' && t.origin !== 'sito') return false;
      if (filter === 'bottiglia' && !t.bottle) return false;
      if (filter === 'alla-porta' && !paysAtDoor(t)) return false;
      if (filter === 'da-pagare' && t.status !== 'da_pagare') return false;
      if (filter === 'annullati' ? t.status !== 'annullato' : t.status === 'annullato') return false;
      if (!q) return true;
      const text = nameKey(`${t.name} ${t.referent}`);
      return needle.split(' ').every((w) => text.includes(w)) || (digits.length >= 4 && t.phone.includes(digits));
    })
    .sort((a, b) => (filter === 'bottiglia' ? (a.bottle || 0) - (b.bottle || 0) : 0) || a.name.localeCompare(b.name, 'it'));
  const limits = womenLimits(event, tickets);
  const cards = [
    ['Col QR, in tutto', stats.totale],
    ['Donne', stats.donne],
    ['Uomini', stats.uomini],
    ...(stats.daDefinire.attesi ? [['Donna o uomo da definire', stats.daDefinire] as const] : []),
    ['Pagano all’ingresso', stats.allaPorta],
    ['Ai tavoli', stats.tavoli],
    ['Registrate dal sito', stats.dalSito],
  ] as const;

  return (
    <main className="crm-shell c360 c360-page">
      <div className="c360-wrap">
        <CrmNav crmPath={crmPath} active="ingressi" />
        <h1 className="c360-display">Lead, tavoli e QR</h1>
        <p className="c360-muted">{event.name}</p>
        <nav aria-label="Schede della serata" className="ing-tabs">
          {VIEWS.map(([id, label]) => (
            <a key={id} href={`${crmPath}/ingressi?v=${id}${id !== 'lead' && event !== INGRESSI_EVENTS[0] ? `&e=${event.id}` : ''}`} aria-current={view === id ? 'page' : undefined}>
              {label}{id === 'tavoli' ? ` (${tables.length})` : id === 'lista' ? ` (${stats.persone.totale})` : ''}
            </a>
          ))}
        </nav>
        {toCollect > 0 && view !== 'tavoli' && (
          <p className="c360-card ing-avviso"><b>{toCollect === 1 ? 'Un tavolo' : `${toCollect} tavoli`} da incassare al locale.</b> <a href={`${crmPath}/ingressi?v=tavoli&e=${event.id}`}>Vedi i tavoli</a></p>
        )}
        {view === 'lead' && <LeadView crmPath={crmPath} query={query} tickets={tickets} entries={entries} />}
        {view === 'tavoli' && <TablesView event={event} tickets={tickets} entries={entries} tables={tables} bottles={bottleGroups(tickets, entries)} limits={limits} esito={query.esito} crmPath={crmPath} />}
        {view === 'lista' && (
          <>
            <section className="c360-card ing-tot" aria-label="Persone in lista">
              <p><strong>{stats.persone.totale}</strong> {stats.persone.totale === 1 ? 'persona' : 'persone'} in lista in tutto</p>
              <ul>
                <li>{persone(stats.persone.confermate)} di chi ci ha scritto</li>
                <li>{persone(stats.persone.invitate)} col QR d’invito, non hanno ancora risposto</li>
                {stats.persone.senzaNome > 0 && <li>{persone(stats.persone.senzaNome)} di cui manca ancora il nome</li>}
              </ul>
            </section>

            <section className="c360-card ing-cards" aria-label="Presenze">
              {cards.map(([label, s]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{s.entrati} di {s.attesi}</strong>
                  <small>{s.attesi - s.entrati} non ancora venuti</small>
                </div>
              ))}
              <div>
                <span>Senza QR</span>
                <strong>{stats.daPagare}</strong>
                <small>aspettiamo il pagamento online</small>
              </div>
              {limits && (
                <div>
                  <span>Gruppi di donne con bottiglia</span>
                  <strong>{limits.gruppi} di {limits.gruppiMax}</strong>
                  <small><a href={`${crmPath}/ingressi?v=tavoli&e=${event.id}`}>Vedi i gruppi</a></small>
                </div>
              )}
              {limits && (
                <div>
                  <span>QR donne usati</span>
                  <strong>{limits.donne}</strong>
                  <small>il sito si ferma a {limits.donneMax}</small>
                </div>
              )}
            </section>

            <section className="c360-card">
              <h2 className="c360-display">Alla porta</h2>
              <p>
                Apri <a href="/it/ingressi" target="_blank" rel="noopener">nightlifemilan.com/it/ingressi</a> dal telefono e inserisci il PIN{' '}
                <b>{doorPin() || 'non disponibile'}</b>. Chi ha il PIN vede solo nomi e biglietti, non il CRM.
              </p>
              <a className="c360-btn c360-btn--ghost" href={`/api/crm/ingressi?e=${event.id}&format=csv`}>Scarica la lista per Excel</a>
            </section>

            <form method="get" role="search" className="c360-card c360-form-grid">
              <input type="hidden" name="v" value="lista" />
              <label>Serata
                <select name="e" defaultValue={event.id}>
                  {INGRESSI_EVENTS.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                </select>
              </label>
              <label>Mostra
                <select name="f" defaultValue={filter}>
                  {FILTERS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                </select>
              </label>
              <label>Nome o numero<input name="q" defaultValue={q} /></label>
              <div><button className="c360-btn">Cerca</button></div>
            </form>

            <section className="c360-card" aria-label="Lista nominale">
              <h2 className="c360-display">Lista nominale ({rows.length})</h2>
              {rows.length === 0 ? (
                <p className="c360-muted">Nessun nome con questi filtri.</p>
              ) : (
                <ul className="ing-list">
                  {rows.slice(0, PAGE).map((t) => (
                    <li key={t.code}>
                      <div>
                        <b>{t.name}</b>
                        <span>{kind(t)}{t.referent && nameKey(t.referent) !== nameKey(t.name) ? `, con ${t.referent}` : ''}</span>
                        {(t.origin === 'sito' || t.bottle) && (
                          <span>{[t.origin === 'sito' ? 'Dal sito' : '', awaitsName(t) ? 'nome ancora da scrivere' : '', t.bottle ? `gruppo donne ${t.bottle}, tavolo con bottiglia offerta` : ''].filter(Boolean).join(', ')}</span>
                        )}
                        {t.party ? <span>Prenotazione per {persone(t.party)}</span> : null}
                        <span>+{t.phone} · {t.code}</span>
                      </div>
                      <strong className={entries[t.code] ? 'ing-in' : ''}>
                        {ticketStatusLabel(t, entries[t.code])}
                      </strong>
                      <form action={entries[t.code] ? undoCheckInAction : cancelTicketAction}>
                        <input type="hidden" name="code" value={t.code} />
                        {t.status !== 'annullato' && (
                          <CrmSubmitButton className="c360-btn c360-btn--ghost" ariaLabel={`${entries[t.code] ? 'Annulla ingresso' : 'Annulla biglietto'} di ${t.name}`}>
                            {entries[t.code] ? 'Annulla ingresso' : 'Annulla biglietto'}
                          </CrmSubmitButton>
                        )}
                      </form>
                    </li>
                  ))}
                </ul>
              )}
              {rows.length > PAGE && <p className="c360-muted">Mostro i primi {PAGE}. Cerca un nome o scarica la lista completa.</p>}
            </section>
          </>
        )}
      </div>
      <style>{CSS}</style>
    </main>
  );
}

const CSS = `
.ing-tabs{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0}
.ing-tabs a{min-height:48px;display:inline-flex;align-items:center;padding:0 18px;border:1px solid var(--c360-line);border-radius:10px;color:inherit;font-weight:650;text-decoration:none}
.ing-tabs a[aria-current]{background:#17161a;border-color:#17161a;color:#fff}
.ing-avviso{margin:0 0 18px}
.ing-tot p{margin:0;font-size:20px}.ing-tot strong{font-size:44px;line-height:1.05;margin-right:6px}.ing-tot ul{margin:10px 0 0;padding:0;list-style:none;display:grid;gap:4px;color:var(--c360-soft);font-size:16px}
.ing-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:18px}
.ing-cards div{display:grid;gap:2px}.ing-cards strong{font-size:26px;line-height:1.15}.ing-cards small,.ing-list span{color:var(--c360-soft);font-size:15px}
.ing-list{list-style:none;margin:0;padding:0}
.ing-list li{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:14px;align-items:center;padding:12px 0;border-top:1px solid var(--c360-line)}
.ing-list li>div{display:grid;overflow-wrap:anywhere}.ing-in{color:#0b6b3a}
@media(max-width:640px){.ing-list li{grid-template-columns:1fr auto}.ing-list li>div{grid-column:1/-1}}
`;
