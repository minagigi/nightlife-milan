'use client';

import { useState, useTransition, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Building2 } from 'lucide-react';

export default function CrmVenuePayoutToggleButton({
  action,
  customerId,
  locale,
  orderId,
  initialStatus,
  formattedAmount,
  vista,
  sub,
  back,
}: {
  action: (formData: FormData) => Promise<void>;
  customerId: string;
  locale: string;
  orderId: string;
  initialStatus: 'to_pay' | 'paid';
  formattedAmount: string;
  vista: string;
  sub: string;
  back: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<'to_pay' | 'paid'>(initialStatus);
  const [saving, setSaving] = useState(false);
  const [, startTransition] = useTransition();

  const nextTarget = status === 'paid' ? 'to_pay' : 'paid';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;

    const prevStatus = status;
    const desired = prevStatus === 'paid' ? 'to_pay' : 'paid';
    setStatus(desired);
    setSaving(true);

    try {
      const response = await fetch('/api/crm/venue-payouts', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          venuePayoutStatus: desired,
          activityNote:
            desired === 'paid'
              ? `Ordine ${orderId}: segnato pagato al locale (${formattedAmount})`
              : `Ordine ${orderId}: riportato da pagare al locale (${formattedAmount})`,
        }),
      });
      if (!response.ok) {
        setStatus(prevStatus);
        return;
      }
      startTransition(() => {
        router.refresh();
      });
    } catch {
      setStatus(prevStatus);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form action={action} onSubmit={handleSubmit}>
      <input type="hidden" name="customerId" value={customerId} />
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="orderId" value={orderId} />
      <input type="hidden" name="venuePayoutStatus" value={nextTarget} />
      <input type="hidden" name="originView" value="paid_table" />
      <input type="hidden" name="vista" value={vista} />
      <input type="hidden" name="sub" value={sub} />
      <input type="hidden" name="back" value={back} />
      <button
        type="submit"
        disabled={saving}
        aria-busy={saving || undefined}
        className={`inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition ${
          status === 'to_pay'
            ? 'bg-amber-300 text-[#050505] hover:bg-amber-200 disabled:opacity-75'
            : 'border border-emerald-400/50 bg-emerald-950/45 text-emerald-200 hover:bg-emerald-900/55 disabled:opacity-75'
        }`}
      >
        <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {status === 'to_pay'
          ? saving
            ? `Salvataggio (${formattedAmount})...`
            : `Segna pagato al locale (${formattedAmount})`
          : saving
            ? 'Aggiornamento...'
            : '✓ Pagato al locale · Riporta da pagare'}
      </button>
    </form>
  );
}
