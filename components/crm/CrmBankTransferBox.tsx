import crypto from 'node:crypto';
import type { SinglePassOrder } from '@/lib/single-pass/types';
import CrmBankTransferForm from './CrmBankTransferForm';

function euro(cents: number): string {
  return new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(cents / 100);
}

/**
 * Bonifico ricevuto: porta l'ordine a pagato (acconto o saldo). Senza questo il cliente che paga con
 * bonifico restava "in attesa di pagamento" e riceveva i solleciti del recupero carrelli.
 */
export function CrmBankTransferBox({
  order,
  customerId,
  locale,
  back,
  lingua,
}: {
  order: SinglePassOrder;
  customerId: string;
  locale: string;
  back?: string | null;
  lingua?: string;
}) {
  const bt = order.bankTransfer;
  const isPaid = order.status === 'paid';
  if (order.status === 'cancelled') return null;
  if (isPaid && !bt) return null; // pagato con Stripe: niente da registrare
  if (isPaid && bt && bt.balanceDueCents <= 0) {
    return (
      <section className="c360-card" style={{ background: '#ecfdf5', borderColor: '#10b981' }}>
        <p style={{ margin: 0, fontWeight: 600, color: '#065f46' }}>
          ✓ Pagato con bonifico: {euro(bt.totalReceivedCents)} incassati (ultimo il {bt.receivedAt.slice(0, 10)}).
        </p>
      </section>
    );
  }
  // Importo suggerito = residuo: il saldo ancora da incassare, oppure tutto l'ordine se non c'è acconto.
  const residualCents = bt ? bt.balanceDueCents : order.totalCents;
  const today = new Date().toISOString().slice(0, 10);
  return (
    <section className="c360-card" style={{ background: '#fffbeb', borderColor: '#f59e0b', display: 'grid', gap: 10 }}>
      <div>
        <h3 style={{ margin: 0 }}>{bt ? 'Saldo con bonifico da incassare' : 'Pagato con bonifico?'}</h3>
        <p className="c360-muted" style={{ margin: '2px 0 0' }}>
          {bt
            ? `Acconto di ${euro(bt.totalReceivedCents)} già registrato. Resta da incassare ${euro(bt.balanceDueCents)}.`
            : `Totale ordine ${euro(order.totalCents)}. Registrare il bonifico ferma subito i solleciti di pagamento e apre la lavorazione.`}
        </p>
      </div>
      <CrmBankTransferForm
        customerId={customerId}
        locale={locale}
        orderId={order.id}
        nonce={crypto.randomUUID()}
        defaultAmount={(residualCents / 100).toFixed(2).replace('.', ',')}
        today={today}
        back={back}
        lingua={lingua}
      />
    </section>
  );
}
