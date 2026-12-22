'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function resolveCrmBaseFromPathname(pathname: string | null): string {
  const m = (pathname || '').match(/^(\/[a-z]{2}(?:-[a-z]{2})?)\/crm(?:\/|$)/i);
  if (m && m[1].toLowerCase() !== '/en') return `${m[1]}/crm`;
  return '/crm';
}

export default function CrmError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const crmBase = resolveCrmBaseFromPathname(pathname);

  useEffect(() => {
    console.error('[crm-error]', error);
  }, [error]);

  return (
    <main className="crm-shell flex min-h-screen flex-col items-center justify-center bg-[#0c0d0f] px-4 text-center text-white">
      <div className="max-w-md space-y-5 border border-white/15 bg-white/[0.03] p-6">
        <p className="font-mono text-xs uppercase tracking-wider text-amber-300">CRM Nightlife Milan</p>
        <h1 className="text-xl font-semibold text-white">Operazione temporaneamente interrotta</h1>
        <p className="text-sm text-white/70">
          Si è verificato un errore temporaneo durante il caricamento o il salvataggio nel CRM. Nessuna uscita verso il
          sito pubblico.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-[44px] items-center bg-[#E8C068] px-5 text-xs font-semibold uppercase tracking-wider text-[#050505] hover:bg-[#f2cf7e]"
          >
            Riprova ora
          </button>
          <Link
            href={`${crmBase}?vista=ecommerce`}
            prefetch={false}
            className="inline-flex min-h-[44px] items-center border border-white/25 px-5 text-xs font-semibold uppercase tracking-wider text-white hover:border-white"
          >
            Torna agli ordini CRM
          </Link>
        </div>
      </div>
    </main>
  );
}
