import Link from 'next/link';

export default function CrmNotFound() {
  return (
    <main className="crm-shell flex min-h-screen flex-col items-center justify-center bg-[#0c0d0f] px-4 text-center text-white">
      <div className="max-w-md space-y-5 border border-white/15 bg-white/[0.03] p-6">
        <p className="font-mono text-xs uppercase tracking-wider text-amber-300">CRM Nightlife Milan</p>
        <h1 className="text-xl font-semibold text-white">Scheda o voce CRM non trovata</h1>
        <p className="text-sm text-white/70">
          La voce richiesta non esiste o è stata rimossa dal CRM.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/it/crm?vista=ecommerce"
            prefetch={false}
            className="inline-flex min-h-[44px] items-center bg-[#E8C068] px-5 text-xs font-semibold uppercase tracking-wider text-[#050505] hover:bg-[#f2cf7e]"
          >
            Torna agli ordini CRM
          </Link>
        </div>
      </div>
    </main>
  );
}
