'use client';

import { useActionState } from 'react';
import {
  recordBankTransferFormAction,
  type BankTransferFormState,
} from '@/app/(crm)/[locale]/crm/customer/actions';
import CrmSubmitButton from './CrmSubmitButton';

/**
 * Modulo «Registra bonifico» della scheda cliente. Il `nonce` nasce col rendering della pagina: un doppio
 * invio dello stesso modulo viene ignorato dal server. Quando il server chiede conferma (importo oltre
 * il totale, saldo diverso dal residuo, data futura) l'avviso compare qui con la casella «Confermo comunque».
 */
export default function CrmBankTransferForm({
  customerId,
  locale,
  orderId,
  nonce,
  defaultAmount,
  today,
  back,
  lingua,
}: {
  customerId: string;
  locale: string;
  orderId: string;
  nonce: string;
  defaultAmount: string;
  today: string;
  back?: string | null;
  lingua?: string;
}) {
  const [state, formAction] = useActionState<BankTransferFormState, FormData>(recordBankTransferFormAction, null);
  const values = state?.values;

  return (
    <form action={formAction} style={{ display: 'grid', gap: 10 }}>
      <input type="hidden" name="customerId" value={customerId} />
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="orderId" value={orderId} />
      <input type="hidden" name="nonce" value={nonce} />
      {back && <input type="hidden" name="back" value={back} />}
      {lingua && <input type="hidden" name="lingua" value={lingua} />}
      {/* La chiave rimonta i campi con i valori appena inviati quando il server chiede conferma. */}
      <div
        key={values ? `${values.kind}|${values.amount}|${values.receivedAt}|${values.note}` : 'iniziale'}
        className="c360-row"
        style={{ flexWrap: 'wrap', gap: 8, alignItems: 'end' }}
      >
        <label style={{ display: 'grid', gap: 4 }}>
          <span className="c360-muted">Tipo</span>
          <select name="kind" defaultValue={values?.kind || 'saldo'} style={{ minHeight: 44 }}>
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
            defaultValue={values?.amount || defaultAmount}
            style={{ minHeight: 44, width: 130 }}
          />
        </label>
        <label style={{ display: 'grid', gap: 4 }}>
          <span className="c360-muted">Data accredito</span>
          <input type="date" name="receivedAt" defaultValue={values ? values.receivedAt : today} style={{ minHeight: 44 }} />
        </label>
        <label style={{ display: 'grid', gap: 4, flex: '1 1 200px' }}>
          <span className="c360-muted">Nota (CRO, banca, ordinante)</span>
          <input name="note" maxLength={300} defaultValue={values?.note || ''} style={{ minHeight: 44 }} />
        </label>
        {state && (
          <div
            role="alert"
            style={{ flex: '1 1 100%', display: 'grid', gap: 6, border: '1px solid #d9381e', background: '#fff8f6', padding: 10 }}
          >
            <p style={{ margin: 0, fontWeight: 600, color: '#b52d16' }}>Bonifico non ancora registrato. {state.message}.</p>
            <label style={{ display: 'flex', gap: 8, alignItems: 'center', minHeight: 44, fontWeight: 600 }}>
              <input type="checkbox" name="confirm" required style={{ width: 20, height: 20 }} />
              Confermo comunque
            </label>
          </div>
        )}
        <CrmSubmitButton className="c360-btn" style={{ minHeight: 44 }}>
          {state ? 'Registra bonifico con conferma' : 'Registra bonifico'}
        </CrmSubmitButton>
      </div>
    </form>
  );
}
