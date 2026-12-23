import type { Metadata } from 'next';
import CrmNav from '@/components/crm/CrmNav';
import CrmUnreadNotice from '@/components/crm/CrmUnreadNotice';
import { requireCrmServerSession } from '@/lib/crmAuthVault';
import { buildClientRows, clientiHref } from '@/lib/crmClientList';
import {
  buildCustomer360List,
  createIdentityResolver,
  findCustomer360,
  listCustomerIndex,
  loadNoMergeTokens,
} from '@/lib/crmCustomer360';
import { todayInRome } from '@/lib/eventDateParse';
import { NO_AD, NO_AD_LABEL, filterFormLeads, listFormLeads, parseLeadFilters, summarizeByAd } from '@/lib/metaLeadsList';
import { listAllCartDrafts, listAllOrdersDetailed } from '@/lib/single-pass/store';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;
export const metadata: Metadata = {
  title: 'Lead da moduli | Nightlife Milan CRM',
  robots: { index: false, follow: false, nocache: true },
};

const PAGE = 200;
const WHEN = new Intl.DateTimeFormat('it-IT', {
  timeZone: 'Europe/Rome', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
});

export default async function LeadModuliPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  await requireCrmServerSession(locale);
  const crmPath = locale === 'en' ? '/crm' : `/${locale}/crm`;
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

  const inEvent = filterFormLeads(meta?.leads || [], { ...filters, a: '', q: '' });
  const ads = summarizeByAd(inEvent);
  const rows = filterFormLeads(inEvent, filters);
  const href = (next: Partial<typeof filters>) => {
    const f = { ...filters, ...next };
    const sp = new URLSearchParams();
    if (f.e !== 'aston') sp.set('e', f.e);
    if (f.a) sp.set('a', f.a);
    if (f.q) sp.set('q', f.q);
    const qs = sp.toString();
    return `${qs ? `?${qs}` : ''}`;
  };
  const here = `${crmPath}/moduli${href({})}`;
  const taggedHref = clientiHref(crmPath, new URLSearchParams(), { etichetta: 'Modulo Meta' });

  return (
    <main className="crm-shell c360 c360-page">
      <div className="c360-wrap">
        <CrmNav crmPath={crmPath} active="moduli" />
        <CrmUnreadNotice count={unread.length} />
        <h1 className="c360-display">Lead da moduli ({inEvent.length})</h1>
        <p className="c360-muted">
          Chi ha compilato un modulo su Facebook o Instagram negli ultimi 90 giorni, con l&apos;inserzione da cui è arrivato.
        </p>
        {(!meta || !meta.configured || meta.incomplete) && (
          <p role="alert" className="crm-unread">
            {meta?.incomplete ? 'Un modulo non si è letto da Meta: l’elenco non è completo.' : 'Meta non risponde: l’elenco con le inserzioni non è disponibile.'}{' '}
            Ricarica tra poco. I contatti già salvati sono in <a href={taggedHref}>Clienti, etichetta Modulo Meta</a>.
          </p>
        )}

        <section className="c360-card" aria-label="Contatti per inserzione">
          <h2 className="c360-display">Da quale inserzione</h2>
          {ads.length === 0 ? (
            <p className="c360-muted">Nessun contatto.</p>
          ) : (
            <ul className="lm-ads">
              {ads.map((ad) => (
                <li key={ad.key}>
                  <a href={`${crmPath}/moduli${href({ a: ad.key, q: '' })}`} aria-current={filters.a === ad.key ? 'true' : undefined}>
                    <strong>{ad.count}</strong>
                    <span><b>{ad.adName}</b>{ad.campaignName && <small>{ad.campaignName}</small>}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          {filters.a && <a className="c360-btn c360-btn--ghost" href={`${crmPath}/moduli${href({ a: '' })}`}>Mostra tutte le inserzioni</a>}
        </section>

        <form method="get" action={`${crmPath}/moduli`} role="search" className="c360-card c360-form-grid">
          <label>Evento
            <select name="e" defaultValue={filters.e}>
              <option value="aston">Aston al Madison, 26 dicembre</option>
              <option value="tutti">Tutti i moduli</option>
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
                    </div>
                    <div>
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
          {rows.length > 0 && (
            <a className="c360-btn c360-btn--ghost" href={`/api/crm/meta-leads${href({})}`}>Scarica l&apos;elenco per Excel</a>
          )}
        </section>
      </div>
      <style>{CSS}</style>
    </main>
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
