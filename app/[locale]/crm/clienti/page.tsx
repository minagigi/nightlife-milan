import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import CrmNav from '@/components/crm/CrmNav';
import CrmUnreadNotice from '@/components/crm/CrmUnreadNotice';
import CrmSubmitButton from '@/components/crm/CrmSubmitButton';
import CrmUrlCleaner from '@/components/crm/CrmUrlCleaner';
import { requireCrmServerSession } from '@/lib/crmAuthVault';
import {
  CLIENT_SORT_OPTIONS,
  buildClientRows,
  clientLanguageLabel,
  clientLanguageOptions,
  clientTagOptions,
  clientiHref,
  dueFollowUps,
  filterClientRows,
  followUpLabel,
  hasActiveClientFilters,
  parseClientParams,
  sortClientRows,
  type ClientRow,
} from '@/lib/crmClientList';
import { loadContactBlocks } from '@/lib/crmConsent';
import { LEAD_STAGES, buildCustomer360List, listCustomerIndex, loadNoMergeTokens } from '@/lib/crmCustomer360';
import { CRM_VIP_LABELS, paginateRows } from '@/lib/crmListParams';
import { todayInRome } from '@/lib/eventDateParse';
import { listAllCartDrafts, listAllOrdersDetailed } from '@/lib/single-pass/store';
import { completeFollowUpAction, createClientAction, setFollowUpAction } from './actions';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export const metadata: Metadata = {
  title: 'Clienti | Nightlife Milan CRM',
  robots: { index: false, follow: false, nocache: true },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** Promemoria mostrati nel riquadro «Da ricontattare»; gli altri con «Vedi tutti». */
const DUE_SHOWN = 20;

const eur = (cents: number) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(cents / 100);

const DAY = new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: 'numeric', month: 'short', year: 'numeric' });

function dayOf(iso: string | null): string {
  if (!iso) return 'mai';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? 'mai' : DAY.format(d);
}

function Badge({ tone, children }: { tone: string; children: ReactNode }) {
  return <span className={`c360-badge c360-badge--${tone}`}>{children}</span>;
}

function followUpBadge(row: ClientRow): ReactNode {
  if (row.followUpState === 'scaduto') return <Badge tone="urgent">In ritardo</Badge>;
  if (row.followUpState === 'oggi') return <Badge tone="warn">Oggi</Badge>;
  return null;
}

const VIP_FILTER_OPTIONS = [
  { id: 'all', label: 'Tutti' },
  { id: 'vip', label: 'VIP e VVIP' },
  { id: 'vvip', label: 'Solo VVIP' },
  { id: 'none', label: 'Senza VIP' },
] as const;

export default async function CrmClientiPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: SearchParams;
}) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  await requireCrmServerSession(locale);
  const crmPath = locale === 'en' ? '/crm' : `/${locale}/crm`;
  const now = new Date();

  const [{ orders, unread: unreadOrders }, carts, index, noMergeTokens, blocks] = await Promise.all([
    listAllOrdersDetailed(1000),
    listAllCartDrafts(500),
    listCustomerIndex(),
    loadNoMergeTokens(),
    // Registro dei blocchi non leggibile: l'elenco si apre lo stesso (vale solo l'elenco fisso).
    loadContactBlocks().catch(() => null),
  ]);
  const customers = buildCustomer360List(orders, carts, index, now, noMergeTokens);
  const customerById = new Map(customers.map((c) => [c.id, c]));
  const allRows = buildClientRows(customers, blocks, todayInRome(now));

  const { filters, ord, page } = parseClientParams(query);
  const filtered = sortClientRows(filterClientRows(allRows, customerById, filters), ord);
  const slice = paginateRows(filtered, page);
  const due = dueFollowUps(allRows);
  const languages = clientLanguageOptions(allRows);
  const tags = clientTagOptions(allRows);
  const filtering = hasActiveClientFilters(filters);

  const current = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) if (typeof value === 'string') current.set(key, value);
  const listHref = clientiHref(crmPath, current);
  const notice = typeof query.esito === 'string' ? query.esito : '';
  const openNew = query.nuovo === '1';
  const contactsHref = `${crmPath}?vista=contacts${filters.q ? `&q=${encodeURIComponent(filters.q)}` : ''}`;
  const schedaHref = (id: string, hash = '') =>
    `${crmPath}/customer/${encodeURIComponent(id)}?back=${encodeURIComponent(listHref)}${hash ? `#${hash}` : ''}`;

  /** Campi nascosti dei pulsanti del riquadro «Da ricontattare». */
  const followUpHidden = (row: ClientRow) => (
    <>
      <input type="hidden" name="customerId" value={row.id} />
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="ritorno" value="elenco" />
      <input type="hidden" name="back" value={listHref} />
      <input type="hidden" name="followUpReason" value={row.followUpReason} />
    </>
  );

  return (
    <main className="crm-shell c360 c360-page">
      <CrmUrlCleaner keys={['esito', 'nuovo']} rememberList />
      <div className="c360-wrap c360-clienti">
        <CrmNav crmPath={crmPath} active="clienti" />
        <CrmUnreadNotice count={unreadOrders.length} />

        <header className="crm-diary-head">
          <h1 className="c360-display">Clienti ({allRows.length})</h1>
        </header>

        {notice && (
          <p className="c360-notice" role="status">
            {notice}
          </p>
        )}

        <section id="da-ricontattare" className="c360-card" aria-labelledby="c360-da-ricontattare">
          <h2 id="c360-da-ricontattare" className="c360-display">
            Da ricontattare ({due.length})
          </h2>
          {due.length === 0 ? (
            <p className="c360-muted" style={{ margin: 0 }}>
              Nessun promemoria per oggi. Un promemoria si fissa dalla scheda del cliente, nel riquadro Promemoria.
            </p>
          ) : (
            <>
              <ul className="c360-followups">
                {due.slice(0, DUE_SHOWN).map((row) => (
                  <li key={row.id} className="c360-followup-row">
                    <div className="c360-followup-what">
                      <div className="c360-row">
                        <a className="c360-client-name" href={schedaHref(row.id, 'promemoria')}>
                          {row.name}
                        </a>
                        {followUpBadge(row)}
                        <span className="c360-muted">{followUpLabel(row.followUpAt)}</span>
                      </div>
                      {row.followUpReason && <p style={{ margin: '4px 0 0', overflowWrap: 'anywhere' }}>{row.followUpReason}</p>}
                    </div>
                    <div className="c360-followup-actions">
                      <form action={completeFollowUpAction}>
                        {followUpHidden(row)}
                        <CrmSubmitButton className="c360-btn" ariaLabel={`Fatto: ${row.name} ricontattato`}>
                          Fatto
                        </CrmSubmitButton>
                      </form>
                      <form action={setFollowUpAction}>
                        {followUpHidden(row)}
                        <input type="hidden" name="rinvia" value="1" />
                        <CrmSubmitButton className="c360-btn c360-btn--ghost" ariaLabel={`Rimanda ${row.name} a domani`}>
                          Rimanda a domani
                        </CrmSubmitButton>
                      </form>
                      <form action={setFollowUpAction}>
                        {followUpHidden(row)}
                        <input type="hidden" name="rinvia" value="7" />
                        <CrmSubmitButton className="c360-btn c360-btn--ghost" ariaLabel={`Rimanda ${row.name} di 7 giorni`}>
                          Rimanda di 7 giorni
                        </CrmSubmitButton>
                      </form>
                    </div>
                  </li>
                ))}
              </ul>
              {due.length > DUE_SHOWN && (
                <p style={{ margin: '12px 0 0' }}>
                  <a className="c360-btn c360-btn--ghost" href={clientiHref(crmPath, new URLSearchParams(), { ricontatto: '1', ord: 'ricontatto' })}>
                    Vedi tutti ({due.length})
                  </a>
                </p>
              )}
            </>
          )}
        </section>

        <details id="nuovo-cliente" className="c360-card" open={openNew}>
          <summary>+ Nuovo cliente</summary>
          <div id="nuovo">
            <form action={createClientAction} className="c360-form-grid" style={{ marginTop: 10 }}>
              <input type="hidden" name="locale" value={locale} />
              <input type="hidden" name="back" value={listHref} />
              <label>
                Nome e cognome
                <input type="text" name="fullName" required maxLength={120} autoComplete="off" />
              </label>
              <label>
                Fase del lead
                <select name="leadStage" defaultValue="">
                  <option value="">Lascia com’è (se è nuovo: Nuovo lead)</option>
                  {LEAD_STAGES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                WhatsApp
                <input type="tel" name="phone" placeholder="+39 ..." autoComplete="off" />
              </label>
              <label>
                Email
                <input type="email" name="email" placeholder="nome@esempio.it" autoComplete="off" />
              </label>
              <label className="c360-span">
                Cosa chiede
                <textarea name="request" placeholder="Es. tavolo per 6 persone sabato sera" />
              </label>
              <p className="c360-muted c360-span" style={{ margin: 0 }}>
                Serve almeno un&apos;email o un numero WhatsApp. Se il recapito è già nel CRM si aggiorna la sua scheda,
                senza crearne un&apos;altra.
              </p>
              <div className="c360-span">
                <CrmSubmitButton className="c360-btn c360-btn--accent">Salva cliente</CrmSubmitButton>
              </div>
            </form>
          </div>
        </details>

        <form method="get" action={`${crmPath}/clienti`} role="search" className="c360-card c360-form-grid c360-client-filters">
          <label className="c360-span">
            Cerca per nome, telefono, email, etichetta o ordine
            <input type="search" name="q" defaultValue={filters.q} placeholder="Es. Rossi, 333 123 4567, NLM-SP" />
          </label>
          <label>
            Fase del lead
            <select name="fase" defaultValue={filters.fase}>
              <option value="tutte">Tutte</option>
              {LEAD_STAGES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Lingua
            <select name="lingua" defaultValue={filters.lingua}>
              <option value="">Tutte</option>
              {languages.map((code) => (
                <option key={code} value={code}>
                  {clientLanguageLabel(code)}
                </option>
              ))}
            </select>
          </label>
          <label>
            VIP
            <select name="vip" defaultValue={filters.vip}>
              {VIP_FILTER_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
          {tags.length > 0 && (
            <label>
              Etichetta
              <select name="etichetta" defaultValue={tags.find((t) => t.toLowerCase() === filters.etichetta.toLowerCase()) || ''}>
                <option value="">Tutte</option>
                {tags.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label>
            Ordina per
            <select name="ord" defaultValue={ord}>
              {CLIENT_SORT_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
          <fieldset className="c360-span c360-client-checks">
            <legend>Mostra solo</legend>
            <label>
              <input type="checkbox" name="acquisti" value="1" defaultChecked={filters.acquisti} />
              Chi ha acquistato
            </label>
            <label>
              <input type="checkbox" name="ricontatto" value="1" defaultChecked={filters.ricontatto} />
              Da ricontattare oggi o in ritardo
            </label>
            <label>
              <input type="checkbox" name="bloccati" value="1" defaultChecked={filters.bloccati} />
              Chi non vuole promozioni o messaggi
            </label>
          </fieldset>
          {filters.lingua && (
            <p className="c360-muted c360-span" style={{ margin: 0 }}>
              Di alcuni lead arrivati da WhatsApp la lingua non è ancora salvata: possono mancare da questo elenco.
            </p>
          )}
          <div className="c360-span c360-row">
            <button type="submit" className="c360-btn">
              Cerca e filtra
            </button>
            {filtering && (
              <a className="c360-btn c360-btn--ghost" href={`${crmPath}/clienti`}>
                Togli i filtri
              </a>
            )}
          </div>
        </form>

        <section aria-labelledby="c360-elenco-clienti" className="c360-block">
          <h2 id="c360-elenco-clienti" className="c360-display" style={{ margin: 0 }}>
            {filtering ? `Trovati ${filtered.length}` : `Tutti i clienti (${filtered.length})`}
            {slice.pageCount > 1 ? ` · ${slice.from}-${slice.to}` : ''}
          </h2>

          {filtered.length === 0 ? (
            <div className="c360-card" style={{ display: 'grid', gap: 10 }}>
              <p style={{ margin: 0 }}>
                {filters.q ? `Nessun cliente trovato per «${filters.q}».` : 'Nessun cliente con questi filtri.'}
              </p>
              {filters.q && (
                <p style={{ margin: 0 }}>
                  <a className="c360-btn c360-btn--ghost" href={contactsHref}>
                    Cerca anche tra i contatti degli eventi
                  </a>
                </p>
              )}
            </div>
          ) : (
            <ul className="c360-client-list">
              {slice.rows.map((row) => (
                <li key={row.id} className="c360-client-row">
                  <div className="c360-client-who">
                    <div className="c360-row" style={{ gap: 8 }}>
                      <a className="c360-client-name" href={schedaHref(row.id)}>
                        {row.name}
                      </a>
                      {row.vip !== 'none' && <Badge tone="info">{CRM_VIP_LABELS[row.vip]}</Badge>}
                      {row.blocked === 'doNotContact' && <Badge tone="urgent">Non contattare</Badge>}
                      {row.blocked === 'noReminders' && <Badge tone="warn">Niente promozioni e solleciti</Badge>}
                    </div>
                    {row.tags.some((t) => !/^v?vip$/i.test(t.trim())) && (
                      <div className="c360-row" style={{ gap: 6 }} aria-label="Etichette">
                        {row.tags
                          .filter((t) => !/^v?vip$/i.test(t.trim()))
                          .map((t) => (
                            <Badge key={t} tone="muted">
                              {t}
                            </Badge>
                          ))}
                      </div>
                    )}
                    <p className="c360-client-contacts">
                      {row.phone && <span>WhatsApp +{row.phone}</span>}
                      {row.email && <a href={`mailto:${row.email}`}>{row.email}</a>}
                      {!row.phone && !row.email && <span className="c360-muted">Nessun recapito</span>}
                    </p>
                  </div>
                  <dl className="c360-client-facts">
                    <div>
                      <dt>Fase</dt>
                      <dd>{row.stageLabel}</dd>
                    </div>
                    <div>
                      <dt>Ultimo contatto</dt>
                      <dd>{dayOf(row.lastContactAt)}</dd>
                    </div>
                    <div>
                      <dt>Ricontattare</dt>
                      <dd>
                        {row.followUpAt ? (
                          <>
                            {followUpLabel(row.followUpAt)} {followUpBadge(row)}
                            {row.followUpReason && <span className="c360-client-reason">{row.followUpReason}</span>}
                          </>
                        ) : (
                          'non fissato'
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt>Spesa</dt>
                      <dd>
                        {eur(row.spentCents)} · {row.paidCount} {row.paidCount === 1 ? 'acquisto' : 'acquisti'}
                      </dd>
                    </div>
                  </dl>
                  <div className="c360-client-actions">
                    <a className="c360-btn" href={schedaHref(row.id)}>
                      Apri scheda
                    </a>
                    <a className="c360-btn c360-btn--ghost" href={schedaHref(row.id, 'anagrafica')}>
                      Modifica anagrafica
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {slice.pageCount > 1 && (
            <nav className="c360-row" aria-label="Pagine dell'elenco" style={{ justifyContent: 'space-between' }}>
              {slice.page > 1 ? (
                <a className="c360-btn c360-btn--ghost" href={clientiHref(crmPath, current, { p: slice.page - 1 > 1 ? String(slice.page - 1) : null })}>
                  ← Precedenti
                </a>
              ) : (
                <span />
              )}
              <span className="c360-muted">
                Pagina {slice.page} di {slice.pageCount}
              </span>
              {slice.page < slice.pageCount ? (
                <a className="c360-btn c360-btn--ghost" href={clientiHref(crmPath, current, { p: String(slice.page + 1) })}>
                  Successivi →
                </a>
              ) : (
                <span />
              )}
            </nav>
          )}

          <p className="c360-muted" style={{ margin: 0 }}>
            Chi si è solo iscritto a un evento è in Ordini → Contatti eventi.{' '}
            <a href={contactsHref}>Apri i contatti degli eventi</a>
          </p>
        </section>
      </div>
    </main>
  );
}
