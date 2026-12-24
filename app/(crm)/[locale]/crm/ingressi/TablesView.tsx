import CrmSubmitButton from '@/components/crm/CrmSubmitButton';
import { nameKey, tableBookings, tableInfo, type BottleGroup, type Entry, type IngressiEvent, type TableBooking, type Ticket } from '@/lib/ingressi';
import { collectTableAction, setTableAction } from './actions';

const euro = (n: number) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' } as Intl.NumberFormatOptions).format(n);
const STATE = { da_pagare: 'Da pagare al locale', incassato: 'Incassato', pagato_online: 'Pagato online' } as const;
const ESITO: Record<string, string> = {
  occupato: 'Quel tavolo è uno solo ed è già di un altro gruppo.',
  tavolo: 'Non ho potuto assegnare il tavolo. Ricarica la pagina e riprova.',
};

/** Scheda «Tavoli»: chi ha prenotato, quanto deve pagare al locale e chi è già arrivato. */
export default function TablesView({ event, tickets, entries, tables, bottles, limits, esito, crmPath }: {
  event: IngressiEvent;
  tickets: Ticket[];
  entries: Record<string, Entry>;
  tables: ReturnType<typeof tableBookings>;
  bottles: BottleGroup[];
  limits: { gruppi: number; gruppiMax: number } | null;
  esito: unknown;
  crmPath: string;
}) {
  const sum = (state: TableBooking['state']) => tables.filter((t) => t.state === state).reduce((n, t) => n + t.eur, 0);
  const holders = new Map<string, string>();
  for (const t of tickets) {
    if (t.status !== 'annullato' && !t.table && !t.payment && !tables.some((b) => b.phone === t.phone)) holders.set(t.phone, t.referent || t.name);
  }
  const people = [...holders].sort((a, b) => a[1].localeCompare(b[1], 'it'));
  const names = Object.keys(event.tables || {});
  const problem = typeof esito === 'string' ? ESITO[esito] : '';
  return (
    <>
      {problem && <p role="alert" className="crm-unread">{problem}</p>}
      <section className="c360-card ing-cards" aria-label="Riepilogo tavoli">
        <div><span>Tavoli prenotati</span><strong>{tables.length}</strong></div>
        <div><span>Da incassare al locale</span><strong>{euro(sum('da_pagare'))}</strong></div>
        <div><span>Già incassati</span><strong>{euro(sum('incassato'))}</strong></div>
      </section>

      <section className="c360-card" aria-label="Tavoli">
        <h2 className="c360-display">Tavoli ({tables.length})</h2>
        {tables.length === 0 ? (
          <p className="c360-muted">Nessun tavolo prenotato. Quelli chiesti su WhatsApp arrivano qui da soli.</p>
        ) : (
          <ul className="tav-list">
            {tables.map((b) => (
              <li key={b.code}>
                <div>
                  <b>{b.referent}</b>
                  <a href={`https://wa.me/${b.phone}`} target="_blank" rel="noopener">+{b.phone}</a>
                  <span>{b.people} {b.people === 1 ? 'persona' : 'persone'} su {b.seats} posti{b.inside ? `, ${b.inside} già ${b.inside === 1 ? 'arrivata' : 'arrivate'}` : ''}</span>
                </div>
                <div>
                  <b>{b.table}, {euro(b.eur)}</b>
                  <strong className={b.state === 'da_pagare' ? 'tav-due' : 'ing-in'}>{STATE[b.state]}</strong>
                  <span>{b.guests.map((g) => `${g.name}${entries[g.code] ? ' (arrivato)' : ''}`).join(', ')}</span>
                  {b.people > b.guests.length && <span>Mancano {b.people - b.guests.length} nomi</span>}
                </div>
                <div>
                  {b.state !== 'pagato_online' && (
                    <form action={collectTableAction}>
                      <input type="hidden" name="code" value={b.code} />
                      <input type="hidden" name="paid" value={b.state === 'da_pagare' ? '1' : '0'} />
                      <CrmSubmitButton className={b.state === 'da_pagare' ? 'c360-btn' : 'c360-btn c360-btn--ghost'} ariaLabel={`${b.state === 'da_pagare' ? 'Segna incassato' : 'Rimetti da pagare'} il tavolo di ${b.referent}`}>
                        {b.state === 'da_pagare' ? 'Segna incassato' : 'Rimetti da pagare'}
                      </CrmSubmitButton>
                    </form>
                  )}
                  {b.state === 'da_pagare' && (
                    <form action={setTableAction}>
                      <input type="hidden" name="event" value={event.id} />
                      <input type="hidden" name="crmPath" value={crmPath} />
                      <input type="hidden" name="phone" value={b.phone} />
                      <CrmSubmitButton className="c360-btn c360-btn--ghost" ariaLabel={`Togli il tavolo a ${b.referent}`}>Togli tavolo</CrmSubmitButton>
                    </form>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {limits && (
        <section className="c360-card" aria-label="Gruppi di donne con bottiglia offerta">
          <h2 className="c360-display">Gruppi di donne con bottiglia offerta ({limits.gruppi} di {limits.gruppiMax})</h2>
          <p className="c360-muted">Da 5 donne in su, entrando entro l’1:00. Se annulli tutti i QR di un gruppo il suo tavolo torna libero.</p>
          {bottles.length > 0 && (
            <ul className="tav-list">
              {bottles.map((b) => (
                <li key={b.group}>
                  <div>
                    <b>{b.group}. {b.referent}</b>
                    <a href={`https://wa.me/${b.phone}`} target="_blank" rel="noopener">+{b.phone}</a>
                  </div>
                  <div>
                    <b>{b.people} donne, {b.inside} già {b.inside === 1 ? 'arrivata' : 'arrivate'}</b>
                    <span>{b.guests.map((g) => `${g.name}${entries[g.code] ? ' (arrivata)' : ''}`).join(', ')}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {people.length > 0 && names.length > 0 && (
        <form action={setTableAction} className="c360-card c360-form-grid" aria-label="Assegna un tavolo">
          <input type="hidden" name="event" value={event.id} />
          <input type="hidden" name="crmPath" value={crmPath} />
          <label>Dai un tavolo a
            <select name="phone" required defaultValue="">
              <option value="" disabled>Scegli chi è già in lista</option>
              {people.map(([phone, name]) => <option key={phone} value={phone}>{name} (+{phone})</option>)}
            </select>
          </label>
          <label>Tavolo
            <select name="table" required defaultValue="">
              <option value="" disabled>Scegli il tavolo</option>
              {names.map((n) => {
                const i = tableInfo(event, n);
                const taken = i?.single && tables.some((b) => nameKey(b.table) === nameKey(n));
                return <option key={n} value={n} disabled={Boolean(taken)}>{n}, {euro(i?.eur || 0)}, {i?.seats} posti{taken ? ' (già preso)' : ''}</option>;
              })}
            </select>
          </label>
          <div><CrmSubmitButton className="c360-btn" ariaLabel="Assegna il tavolo">Assegna</CrmSubmitButton></div>
        </form>
      )}
      <style>{CSS}</style>
    </>
  );
}

const CSS = `
.tav-list{list-style:none;margin:0;padding:0}
.tav-list li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) auto;gap:18px;align-items:start;padding:16px 0;border-top:1px solid var(--c360-line)}
.tav-list li>div{display:grid;gap:4px;overflow-wrap:anywhere}.tav-list li>div:last-child{gap:10px}
.tav-list span{color:var(--c360-soft);font-size:15px}.tav-due{color:#8a4b00}
@media(max-width:760px){.tav-list li{grid-template-columns:1fr;gap:10px}}
`;
