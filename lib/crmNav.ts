// Barra di navigazione del CRM e indirizzi della lista ordini. Solo funzioni pure: nessuna lettura.
import { isDiaryHome } from '@/lib/crmDiary';

export type CrmNavKey = 'diario' | 'clienti' | 'ordini' | 'commissioni' | 'recupero' | 'percorso' | 'ingressi' | 'analisi';

export type CrmNavItem = { key: CrmNavKey; label: string; href: string };

/** Voci della barra, sempre tutte e otto (la sezione Clienti è `crmPath/clienti`). */
export function crmNavItems(crmPath: string): CrmNavItem[] {
  return [
    { key: 'diario', label: 'Diario', href: crmPath },
    { key: 'clienti', label: 'Clienti', href: `${crmPath}/clienti` },
    { key: 'ordini', label: 'Ordini', href: `${crmPath}?vista=ecommerce` },
    // 16 dic 2026: commissioni PR riservate e profitto totale, in cima alla scheda Guadagni.
    { key: 'commissioni', label: 'Commissioni e profitto', href: `${crmPath}?vista=fees#commissioni-pr` },
    { key: 'recupero', label: 'Recupero carrelli', href: `${crmPath}?vista=abandoned` },
    { key: 'percorso', label: 'Percorso lead', href: `${crmPath}?coda=pipeline` },
    // 24 dic 2026: lead dei moduli, tavoli e QR della serata in una pagina sola.
    { key: 'ingressi', label: 'Lead, tavoli e QR', href: `${crmPath}/ingressi` },
    { key: 'analisi', label: 'Analisi', href: `${crmPath}/single-pass` },
  ];
}

type Query = Record<string, string | string[] | undefined>;

/** Voce attiva della home del CRM secondo l'indirizzo. */
export function crmNavKeyForHome(q: Query): CrmNavKey {
  if (isDiaryHome(q)) return 'diario';
  const coda = typeof q.coda === 'string' ? q.coda : '';
  if (coda === 'pipeline') return 'percorso';
  const vista = typeof q.vista === 'string' ? q.vista : '';
  if (vista === 'abandoned' || vista === 'unrecoverable') return 'recupero';
  if (vista === 'fees') return 'commissioni';
  return 'ordini';
}

// ---------- Indirizzi della lista ordini (spostati da app/(crm)/[locale]/crm/page.tsx) ----------

export type CrmVistaTab = 'ecommerce' | 'paid' | 'fees' | 'failed' | 'abandoned' | 'unrecoverable' | 'contacts';

/**
 * Link a una scheda della lista ordini. `vista` si scrive sempre, anche `ecommerce`: l'indirizzo senza
 * parametri è il diario.
 */
export function buildTabHref(
  crmPath: string,
  next: {
    vista?: CrmVistaTab;
    sub?: string;
    channel?: string;
    venue?: string;
    q?: string;
    ord?: string;
  },
): string {
  const sp = new URLSearchParams();
  sp.set('vista', next.vista || 'ecommerce');
  if (next.sub && next.sub !== 'all') sp.set('sub', next.sub);
  if (next.channel && next.channel !== 'all') sp.set('channel', next.channel);
  if (next.venue && next.venue !== 'all') sp.set('venue', next.venue);
  if (next.q) sp.set('q', next.q);
  if (next.ord && next.ord !== 'recenti') sp.set('ord', next.ord);
  return `${crmPath}?${sp.toString()}`;
}

/** Parametri della lista da conservare nei link: tutti tranne la pagina e gli esiti già mostrati. */
export function crmListBaseParams(query: Query, transientKeys: readonly string[]): URLSearchParams {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (typeof value === 'string' && value && key !== 'p' && !transientKeys.includes(key)) sp.set(key, value);
  }
  return sp;
}

/**
 * Link alla lista con i filtri correnti più le modifiche (`null` o '' tolgono il parametro).
 * Senza `vista` si aggiunge `vista=ecommerce`, così il link non apre mai il diario.
 */
export function listHref(crmPath: string, base: URLSearchParams, overrides: Record<string, string | null> = {}): string {
  const sp = new URLSearchParams(base);
  for (const [key, value] of Object.entries(overrides)) {
    if (value === null || value === '') sp.delete(key);
    else sp.set(key, value);
  }
  if (!sp.get('vista')) sp.set('vista', 'ecommerce');
  return `${crmPath}?${sp.toString()}`;
}
