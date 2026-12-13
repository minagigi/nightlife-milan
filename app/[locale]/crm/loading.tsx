export default function CrmLoading() {
  return (
    <main className="crm-shell min-h-screen bg-[#0c0d0f] px-3 py-8 text-white sm:px-6" aria-busy="true">
      <div className="mx-auto max-w-[1540px] space-y-5">
        <div className="flex items-center gap-3 border-b border-white/15 pb-4">
          <span className="inline-block h-2.5 w-2.5 animate-pulse bg-[#E8C068]" aria-hidden="true" />
          <p className="font-mono text-xs uppercase tracking-wider text-white/75">
            Caricamento CRM Nightlife Milan...
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="h-24 animate-pulse border border-white/10 bg-white/[0.03]" />
          <div className="h-24 animate-pulse border border-white/10 bg-white/[0.03]" />
          <div className="h-24 animate-pulse border border-white/10 bg-white/[0.03]" />
          <div className="h-24 animate-pulse border border-white/10 bg-white/[0.03]" />
        </div>
      </div>
    </main>
  );
}
