'use client';

import { useEffect, useSyncExternalStore, type CSSProperties } from 'react';
import { isCrmClientiHref, isCrmListHref } from '@/lib/crmListParams';
import { CRM_LIST_STORAGE_KEY } from './CrmUrlCleaner';

/** La lista salvata cambia solo con una navigazione: non serve ascoltare altro. */
const subscribeNothing = () => () => {};

function readStoredList(): string {
  try {
    return window.sessionStorage.getItem(CRM_LIST_STORAGE_KEY) || '';
  } catch {
    // sessionStorage non disponibile: resta il link alla lista.
    return '';
  }
}

const noStoredListOnServer = () => '';

/**
 * «← Torna al CRM» (o «← Torna ai clienti» quando il ritorno è l'elenco Clienti): usa ?back= (già
 * validato dal server); se manca, ad esempio dopo il redirect di un salvataggio, riprende l'ultima lista
 * vista in questa scheda del browser, purché sia una lista del CRM.
 */
export default function CrmBackLink({
  crmPath,
  back,
  className,
  style,
  label,
}: {
  crmPath: string;
  back: string | null;
  className?: string;
  style?: CSSProperties;
  /** Testo fisso; senza, dipende dalla lista a cui si torna. */
  label?: string;
}) {
  const stored = useSyncExternalStore(subscribeNothing, readStoredList, noStoredListOnServer);
  const href = back || (isCrmListHref(stored, crmPath) ? stored : crmPath);

  useEffect(() => {
    if (!back) return;
    try {
      window.sessionStorage.setItem(CRM_LIST_STORAGE_KEY, back);
    } catch {
      // sessionStorage non disponibile: il link usa comunque ?back=.
    }
  }, [back]);

  return (
    <a href={href} className={className} style={style}>
      {label || (isCrmClientiHref(href, crmPath) ? '← Torna ai clienti' : '← Torna al CRM')}
    </a>
  );
}
