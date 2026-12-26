import CrmUnreadNotice from '@/components/crm/CrmUnreadNotice';
import { buildClientRows, clientiHref } from '@/lib/crmClientList';
import {
  buildCustomer360List,
  createIdentityResolver,
  findCustomer360,
  listCustomerIndex,
  loadNoMergeTokens,
} from '@/lib/crmCustomer360';
import { todayInRome } from '@/lib/eventDateParse';
import type { Entry, Ticket } from '@/lib/ingressi';
import {
  NO_AD, NO_AD_LABEL, SITE_FORM, countQr, filterByQr, filterFormLeads, listFormLeads, mergeFormLeads, parseLeadFilters, qrLabel, qrLookup, summarizeByAd,
} from '@/lib/metaLeadsList';
import { listAllCartDrafts, listAllOrdersDetailed } from '@/lib/single-pass/store';

const PAGE = 200;
const WHEN = new Intl.DateTimeFormat('it-IT', {
  timeZone: 'Europe/Rome', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
});

/** Scheda «Lead da moduli»: chi ha compilato un modulo Meta o quello del sito, da dove arriva e se ha il QR. */
export default async function LeadView({
  crmPath,
  query,
  tickets,
  entries,
}: {
  crmPath: string;
  query: Record<string, string | string[] | undefined>;
  tickets: Ticket[];
  entries: Record<string, Entry>;
}) {
  const now = new Date();
  const filters = parseLeadFilters(query);

  const [meta, { orders, unread }, carts, index, noMerge] = await Promise.all([
    listFormLeads().catch((error) => {
      console.error('[meta-leads] pagina', error instanceof Error ? error.message.slice(0, 40) : 'errore');
      return null;
    }),
    listAllOrdersDetailed(1000),
    listAllCartDrafts(500),
    listCustomerIndex(),
    loadNoMergeTokens(),
  ]);
  const customers = buildCustomer360List(orders, carts, index, now, noMerge);
  const rowById = new Map(buildClientRows(customers, null, todayInRome(now)).map((r) => [r.id, r]));
  const resolveId = createIdentityResolver(
    orders.map((o) => ({ id: o.id, email: o.customer.email, whatsapp: o.customer.whatsapp, createdAt: o.createdAt })),
    index,
    noMerge,
  );
  const clientOf = (phone: string) => {
    const customer = phone ? findCustomer360(customers, resolveId({ phone })) : null;
    return customer ? rowById.get(customer.id) || null : null;
  };

  const lookup = qrLookup(tickets, entries);
  const inEvent = filterFormLeads(mergeFormLeads(meta?.leads || [], tickets), { ...filters, a: '', q: '' });
  const qrCount = countQr(inEvent, lookup);
  const ads = summarizeByAd(inEvent);
  const rows = filterByQr(filterFormLeads(inEvent, filters), filters.qr, lookup);
  const href = (next: Partial<typeof filters>) => {
    const f = { ...filters, ...next };
    const sp = new URLSearchParams({ v: 'lead' });
    if (f.e !== 'aston') sp.set('e', f.e);
    if (f.a) sp.set('a', f.a);
    if (f.q) sp.set('q', f.q);
    if (f.qr) sp.set('qr', f.qr);
    return `?${sp.toString()}`;
  };
  const here = `${crmPath}/ingressi${href({})}`;
  const taggedHref = clientiHref(crmPath, new URLSearchParams(), { etichetta: 'Modulo Meta' });

  return (
    <>
      <CrmUnreadNotice count={unread.length} />
      <h2 className="c360-display">Lead da moduli ({inEvent.length})</h2>
      <p className="c360-muted">
        Chi ha compilato un modulo su Facebook o Instagram negli ultimi 90 giorni, con l&apos;inserzione da cui è arrivato, e chi si è
        iscritto dalla pagina dell&apos;Aston sul sito. Chi era già in lista e compila il modulo del sito non compare una seconda volta.
      </p>
      <p>
        <b>{qrCount.con}</b> {qrCount.con === 1 ? 'numero' : 'numeri'} in lista col QR per l&apos;Aston, <b>{qrCount.senza}</b> senza.
      </p>
      {(!meta || !meta.configured || meta.incomplete) && (
        <p role="alert" className="crm-unread">
          {meta?.incomplete ? 'Un modulo non si è letto da Meta: l’elenco non è completo.' : 'Meta non risponde: qui sotto vedi solo chi si è iscritto dal sito.'}{' '}
          Ricarica tra poco. I contatti di Facebook e Instagram già salvati sono in <a href={taggedHref}>Clienti, etichetta Modulo Meta</a>.
        </p>
      )}

      <section className="c360-card" aria-label="Contatti per inserzione">
        <h2 className="c360-display">Da dove arrivano</h2>
        {ads.length === 0 ? (
          <p className="c360-muted">Nessun contatto.</p>
        ) : (
          <ul className="lm-ads">
            {ads.map((ad) => (
              <li key={ad.key}>
                <a href={`${crmPath}/ingressi${href({ a: ad.key, q: '', qr: '' })}`} aria-current={filters.a === ad.key ? 'true' : undefined}>
                  <strong>{ad.count}</strong>
                  <span><b>{ad.adName}</b>{ad.campaignName && <small>{ad.campaignName}</small>}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        {filters.a && <a className="c360-btn c360-btn--ghost" href={`${crmPath}/ingressi${href({ a: '' })}`}>Mostra tutti</a>}
      </section>

      <form method="get" action={`${crmPath}/ingressi`} role="search" className="c360-card c360-form-grid">
        <input type="hidden" name="v" value="lead" />
        <label>Evento
          <select name="e" defaultValue={filters.e}>
            <option value="aston">Aston al Madison, 26 dicembre</option>
            <option value="tutti">Tutti i moduli</option>
          </select>
        </label>
        <label>QR per l&apos;Aston
          <select name="qr" defaultValue={filters.qr}>
            <option value="">Tutti</option>
            <option value="si">In lista col QR</option>
            <option value="no">Senza QR</option>
          </select>
        </label>
        <label>Nome, numero o email<input name="q" defaultValue={filters.q} /></label>
        {filters.a && <input type="hidden" name="a" value={filters.a} />}
        <div><button className="c360-btn">Cerca</button></div>
      </form>

      <section className="c360-card" aria-label="Elenco dei contatti">
        <h2 className="c360-display">Contatti ({rows.length})</h2>
        {rows.length === 0 ? (
          <p className="c360-muted">Nessun contatto con questi filtri.</p>
        ) : (
          <ul className="lm-list">
            {rows.slice(0, PAGE).map((l) => {
              const client = clientOf(l.whatsapp);
              const qr = lookup(l);
              return (
                <li key={l.id}>
                  <div>
                    <b>{l.name || 'Senza nome'}</b>
                    <span>{l.whatsapp ? `+${l.whatsapp}` : 'Numero non valido'}</span>
                    {l.email && <span>{l.email}</span>}
                    <span>Arrivato {WHEN.format(new Date(l.createdAt))}</span>
                  </div>
                  <div>
                    <b>{l.adKey === NO_AD ? NO_AD_LABEL : l.adName || `Inserzione ${l.adKey}`}</b>
                    {l.campaignName && <span>Campagna: {l.campaignName}</span>}
                    {l.adsetName && <span>Gruppo: {l.adsetName}</span>}
                    {l.platform && <span>{l.platform}</span>}
                    {l.adKey === SITE_FORM && <span>{l.people === '1' ? 'Una persona' : `${l.people} persone`}</span>}
                  </div>
                  <div>
                    {qr && <span className={`c360-badge c360-badge--${qr.valid ? 'ok' : 'warn'}`}>{qrLabel(qr)}</span>}
                    <span className="c360-badge c360-badge--info">{client ? client.stageLabel : 'Senza scheda nel CRM'}</span>
                    {client && (
                      <a
                        className="c360-btn c360-btn--ghost"
                        href={`${crmPath}/customer/${encodeURIComponent(client.id)}?back=${encodeURIComponent(here)}`}
                        aria-label={`Apri la scheda di ${l.name || l.whatsapp}`}
                      >
                        Apri scheda
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        {rows.length > PAGE && <p className="c360-muted">Mostro i primi {PAGE}. Scarica l&apos;elenco per averli tutti.</p>}
        {rows.length > 0 && meta?.configured && !meta.incomplete && (
          <a className="c360-btn c360-btn--ghost" href={`/api/crm/meta-leads${href({})}`}>Scarica l&apos;elenco per Excel</a>
        )}
      </section>
      <style>{CSS}</style>
    </>
  );
}

const CSS = `
.lm-ads,.lm-list{list-style:none;margin:0 0 12px;padding:0}
.lm-ads a{display:grid;grid-template-columns:56px minmax(0,1fr);gap:12px;align-items:center;padding:12px 8px;border-top:1px solid var(--c360-line);color:inherit;text-decoration:none}
.lm-ads a:hover,.lm-ads a[aria-current]{background:var(--c360-paper)}
.lm-ads strong{font-size:26px;line-height:1.15;text-align:right}.lm-ads span{display:grid;overflow-wrap:anywhere}
.lm-ads small,.lm-list div>span:not(.c360-badge){color:var(--c360-soft);font-size:15px}
.lm-list li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) auto;gap:18px;align-items:start;padding:14px 0;border-top:1px solid var(--c360-line)}
.lm-list li>div{display:grid;gap:2px;overflow-wrap:anywhere}.lm-list li>div:last-child{gap:10px;justify-items:end}
@media(max-width:760px){.lm-list li{grid-template-columns:1fr;gap:10px}.lm-list li>div:last-child{justify-items:start}}
`;
