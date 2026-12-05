import { recordBankTransferAction } from '@/app/[locale]/crm/customer/actions';
import type { SinglePassOrder } from '@/lib/single-pass/types';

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
}: {
  order: SinglePassOrder;
  customerId: string;
  locale: string;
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
  const suggested = bt ? bt.balanceDueCents : Math.round(order.totalCents / 2);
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
      <form action={recordBankTransferAction} className="c360-row" style={{ flexWrap: 'wrap', gap: 8, alignItems: 'end' }}>
        <input type="hidden" name="customerId" value={customerId} />
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="orderId" value={order.id} />
        <label style={{ display: 'grid', gap: 4 }}>
          <span className="c360-muted">Tipo</span>
          <select name="kind" defaultValue="saldo" style={{ minHeight: 44 }}>
            <option value="saldo">Saldo (pagato tutto)</option>
            <option value="acconto">Acconto (pagato una parte)</option>
          </select>
        </label>
        <label style={{ display: 'grid', gap: 4 }}>
          <span className="c360-muted">Importo ricevuto (€)</span>
          <input
            name="amount"
            inputMode="decimal"
            required
            defaultValue={((bt ? suggested : order.totalCents) / 100).toFixed(2).replace('.', ',')}
           
            style={{ minHeight: 44, width: 130 }}
          />
        </label>
        <label style={{ display: 'grid', gap: 4 }}>
          <span className="c360-muted">Data accredito</span>
          <input type="date" name="receivedAt" defaultValue={today} style={{ minHeight: 44 }} />
        </label>
        <label style={{ display: 'grid', gap: 4, flex: '1 1 200px' }}>
          <span className="c360-muted">Nota (CRO, banca, ordinante)</span>
          <input name="note" maxLength={300} style={{ minHeight: 44 }} />
        </label>
        <button type="submit" className="c360-btn" style={{ minHeight: 44 }}>
          Registra bonifico
        </button>
      </form>
    </section>
  );
}
