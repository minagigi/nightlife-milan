'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { CRM_LIST_STORAGE_KEY } from './CrmUrlCleaner';

/**
 * «← Torna al CRM»: usa ?back= (già validato dal server); se manca, ad esempio dopo il redirect di
 * un salvataggio, riprende l'ultima lista vista in questa scheda del browser, purché sia del CRM.
 */
export default function CrmBackLink({
  crmPath,
  back,
  className,
  style,
  label = '← Torna al CRM',
}: {
  crmPath: string;
  back: string | null;
  className?: string;
  style?: CSSProperties;
  label?: string;
}) {
  const [href, setHref] = useState(back || crmPath);

  useEffect(() => {
    try {
      if (back) {
        window.sessionStorage.setItem(CRM_LIST_STORAGE_KEY, back);
        return;
      }
      const stored = window.sessionStorage.getItem(CRM_LIST_STORAGE_KEY) || '';
      if (stored === crmPath || (stored.startsWith(`${crmPath}?`) && !stored.includes('//') && !stored.includes('\\'))) {
        setHref(stored);
      }
    } catch {
      // sessionStorage non disponibile: resta il link alla lista.
    }
  }, [back, crmPath]);

  return (
    <a href={href} className={className} style={style}>
      {label}
    </a>
  );
}
