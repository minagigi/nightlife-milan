'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CRM_LIST_STORAGE_KEY } from '@/components/crm/CrmUrlCleaner';

/** Percorso della lista CRM ricavato dall'indirizzo attuale (/crm/... oppure /<lingua>/crm/...). */
function crmPathFrom(pathname: string | null): string {
  const parts = (pathname || '').split('/').filter(Boolean);
  const idx = parts.indexOf('crm');
  return idx >= 0 ? `/${parts.slice(0, idx + 1).join('/')}` : '/crm';
}

export default function CrmNotFound() {
  const crmPath = crmPathFrom(usePathname());
  const [href, setHref] = useState(crmPath);

  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem(CRM_LIST_STORAGE_KEY) || '';
      if (stored === crmPath || (stored.startsWith(`${crmPath}?`) && !stored.includes('//'))) setHref(stored);
    } catch {
      // sessionStorage non disponibile: resta il link alla lista.
    }
  }, [crmPath]);

  return (
    <main className="crm-shell min-h-screen bg-[#0c0d0f] px-4 py-16 text-white sm:px-6">
      <div className="mx-auto max-w-xl space-y-5 border border-white/15 bg-white/[0.03] p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#E8C068]">CRM Nightlife Milan</p>
        <h1 className="text-2xl font-semibold">Scheda non trovata</h1>
        <p className="text-sm leading-relaxed text-white/70">
          Il cliente, il contatto o l&apos;ordine che cerchi non esiste più o il link non è completo. Può
          succedere dopo un&apos;unione di schede, un&apos;eliminazione o se l&apos;indirizzo è stato copiato a metà.
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            href={href}
            className="inline-flex min-h-[44px] items-center bg-[#E8C068] px-4 text-xs font-semibold uppercase tracking-wider text-[#050505] hover:bg-[#f2cf7e]"
          >
            ← Torna alla lista del CRM
          </a>
          <a
            href={`${crmPath}?vista=contacts`}
            className="inline-flex min-h-[44px] items-center border border-white/25 px-4 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10"
          >
            Cerca nei contatti
          </a>
        </div>
      </div>
    </main>
  );
}
