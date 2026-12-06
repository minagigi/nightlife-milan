// Parametri delle liste CRM: pagina (?p=), ordinamento (?ord=), VIP (?vip=) e ritorno sicuro (?back=).

export const CRM_PAGE_SIZE = 50;

export type CrmSortKey = 'recenti' | 'importo' | 'nome' | 'evento';

export const CRM_SORT_OPTIONS: Array<{ id: CrmSortKey; label: string }> = [
  { id: 'recenti', label: 'Più recenti' },
  { id: 'importo', label: 'Importo più alto' },
  { id: 'nome', label: 'Nome (A-Z)' },
  { id: 'evento', label: 'Data evento (prossimi prima)' },
];

export function parseSortParam(raw: string | null | undefined): CrmSortKey {
  return raw === 'importo' || raw === 'nome' || raw === 'evento' ? raw : 'recenti';
}

export type CrmVipLevel = 'none' | 'vip' | 'vvip';

export const CRM_VIP_LABELS: Record<CrmVipLevel, string> = {
  none: 'Nessuno',
  vip: 'VIP',
  vvip: 'VVIP',
};

export function parseVipLevel(raw: string | null | undefined): CrmVipLevel {
  const clean = (raw || '').trim().toLowerCase();
  return clean === 'vip' || clean === 'vvip' ? clean : 'none';
}

/** Livello VIP dai tag del profilo: il tag «VVIP» vale più di «VIP». */
export function vipLevelFromTags(tags: string[] | null | undefined): CrmVipLevel {
  const set = new Set((tags || []).map((t) => t.trim().toUpperCase()));
  if (set.has('VVIP')) return 'vvip';
  if (set.has('VIP')) return 'vip';
  return 'none';
}

/** Tag aggiornati col nuovo livello VIP (gli altri tag restano come sono). */
export function tagsWithVipLevel(tags: string[] | null | undefined, level: CrmVipLevel): string[] {
  const rest = (tags || []).filter((t) => {
    const up = t.trim().toUpperCase();
    return up !== 'VIP' && up !== 'VVIP';
  });
  if (level === 'vvip') return ['VVIP', ...rest];
  if (level === 'vip') return ['VIP', ...rest];
  return rest;
}

export type CrmVipFilter = 'all' | 'vip' | 'vvip' | 'none';

export function parseVipFilter(raw: string | null | undefined): CrmVipFilter {
  return raw === 'vip' || raw === 'vvip' || raw === 'none' ? raw : 'all';
}

/** «vip» comprende anche i VVIP. */
export function vipFilterMatches(filter: CrmVipFilter, level: CrmVipLevel): boolean {
  if (filter === 'all') return true;
  if (filter === 'vip') return level === 'vip' || level === 'vvip';
  return level === filter;
}

export function parsePageParam(raw: string | null | undefined): number {
  const n = Number.parseInt(raw || '', 10);
  return Number.isFinite(n) && n >= 1 ? Math.min(n, 100_000) : 1;
}

export type CrmPageSlice<T> = {
  rows: T[];
  page: number;
  pageCount: number;
  total: number;
  from: number;
  to: number;
};

export function paginateRows<T>(rows: T[], page: number, size = CRM_PAGE_SIZE): CrmPageSlice<T> {
  const total = rows.length;
  const pageCount = Math.max(1, Math.ceil(total / size));
  const current = Math.min(Math.max(1, page), pageCount);
  const start = (current - 1) * size;
  const slice = rows.slice(start, start + size);
  return {
    rows: slice,
    page: current,
    pageCount,
    total,
    from: total === 0 ? 0 : start + 1,
    to: start + slice.length,
  };
}

/** L'indirizzo è l'elenco della sezione Clienti (`crmPath/clienti` o `crmPath/clienti?…`). */
export function isCrmClientiHref(value: string, crmPath: string): boolean {
  const clienti = `${crmPath}/clienti`;
  return value === clienti || value.startsWith(`${clienti}?`);
}

/**
 * Indirizzo di una lista del CRM a cui si può tornare: la home (`crmPath` o `crmPath?…`) oppure l'elenco
 * Clienti (`crmPath/clienti` o `crmPath/clienti?…`). Nient'altro: un ritorno non può portare fuori dal CRM
 * né su un altro sito. Il valore si controlla così com'è, senza spazi tolti.
 */
export function isCrmListHref(value: unknown, crmPath: string): value is string {
  if (typeof value !== 'string') return false;
  if (!value || value.length > 2000) return false;
  if (!crmPath.startsWith('/') || crmPath.startsWith('//')) return false;
  if (value !== crmPath && !value.startsWith(`${crmPath}?`) && !isCrmClientiHref(value, crmPath)) return false;
  if (/[\\\u0000-\u001f]/.test(value) || value.includes('//')) return false;
  return true;
}

/**
 * Indirizzo di ritorno alla lista CRM (?back=): accettato solo se `isCrmListHref` lo riconosce,
 * così ?back= non può portare fuori dal CRM né su un altro sito.
 */
export function safeCrmBackHref(raw: unknown, crmPath: string): string | null {
  if (typeof raw !== 'string') return null;
  const value = raw.trim();
  return isCrmListHref(value, crmPath) ? value : null;
}
