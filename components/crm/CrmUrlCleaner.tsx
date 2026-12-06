'use client';

import { useEffect } from 'react';

export const CRM_LIST_STORAGE_KEY = 'crm:lista';

/**
 * Indirizzo pulito: toglie i parametri `keys`; se dopo la pulizia non resta nessun parametro aggiunge
 * quelli di `ensure` (la lista ordini senza parametri sarebbe il diario). `href` è un indirizzo completo;
 * il risultato è percorso + query + ancora.
 */
export function cleanCrmUrl(
  href: string,
  keys: readonly string[],
  ensure?: Record<string, string>,
): { url: string; changed: boolean } {
  const url = new URL(href);
  let changed = false;
  for (const key of keys) {
    if (url.searchParams.has(key)) {
      url.searchParams.delete(key);
      changed = true;
    }
  }
  if (ensure && Object.keys(ensure).length > 0 && [...url.searchParams.keys()].length === 0) {
    for (const [key, value] of Object.entries(ensure)) url.searchParams.set(key, value);
    changed = true;
  }
  return { url: `${url.pathname}${url.search}${url.hash}`, changed };
}

/**
 * Dopo che la pagina ha mostrato l'avviso, toglie dall'indirizzo i parametri di esito (?esito=, ?sync=…)
 * così un ricaricamento o un link copiato non ripete il messaggio. Se `rememberList` è vero salva
 * l'indirizzo pulito della lista, usato da «Torna al CRM» quando ?back= si perde dopo un salvataggio.
 * `ensure`: parametri da rimettere se l'indirizzo resta senza query (solo per la lista ordini).
 */
export default function CrmUrlCleaner({
  keys,
  rememberList = false,
  ensure,
}: {
  keys: string[];
  rememberList?: boolean;
  ensure?: Record<string, string>;
}) {
  const ensureKey = ensure ? JSON.stringify(ensure) : '';
  useEffect(() => {
    try {
      const { url, changed } = cleanCrmUrl(window.location.href, keys, ensureKey ? (JSON.parse(ensureKey) as Record<string, string>) : undefined);
      if (changed) window.history.replaceState(window.history.state, '', url);
      if (rememberList) window.sessionStorage.setItem(CRM_LIST_STORAGE_KEY, url.split('#')[0]);
    } catch {
      // Storage o history non disponibili: nessun effetto sulla pagina.
    }
  }, [keys, rememberList, ensureKey]);
  return null;
}
