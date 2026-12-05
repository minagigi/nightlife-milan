'use client';

import { useEffect } from 'react';

export const CRM_LIST_STORAGE_KEY = 'crm:lista';

/**
 * Dopo che la pagina ha mostrato l'avviso, toglie dall'indirizzo i parametri di esito (?esito=, ?sync=…)
 * così un ricaricamento o un link copiato non ripete il messaggio. Se `rememberList` è vero salva
 * l'indirizzo pulito della lista, usato da «Torna al CRM» quando ?back= si perde dopo un salvataggio.
 */
export default function CrmUrlCleaner({
  keys,
  rememberList = false,
}: {
  keys: string[];
  rememberList?: boolean;
}) {
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      let changed = false;
      for (const key of keys) {
        if (url.searchParams.has(key)) {
          url.searchParams.delete(key);
          changed = true;
        }
      }
      const clean = `${url.pathname}${url.search}${url.hash}`;
      if (changed) window.history.replaceState(window.history.state, '', clean);
      if (rememberList) window.sessionStorage.setItem(CRM_LIST_STORAGE_KEY, `${url.pathname}${url.search}`);
    } catch {
      // Storage o history non disponibili: nessun effetto sulla pagina.
    }
  }, [keys, rememberList]);
  return null;
}
