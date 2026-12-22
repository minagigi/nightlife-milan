// Riquadri «Contatti consentiti» (registro dei blocchi) e «Recapiti in comune» (separazione di persone
// unite da un'email o un telefono condiviso) della scheda 360.
import CrmSubmitButton from '@/components/crm/CrmSubmitButton';
import {
  readContactBlockSources,
  strongerBlockLevel,
  type ContactBlockEffectiveLevel,
  type ContactBlockLevel,
  type ContactBlockSource,
} from '@/lib/crmConsent';
import { identityToken, type Customer360 } from '@/lib/crmCustomer360';
import { normalizeCustomerEmail } from '@/lib/crmIdentity';
import type { CustomerContactBlockView } from '@/lib/crmOperations';
import { normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';
import { saveContactBlockAction, separateSharedContactAction } from '../actions';

const SOURCE_TEXT: Record<ContactBlockSource, string> = {
  operator: 'impostato dallo staff nel CRM',
  'bot:senza-solleciti': 'Concierge WhatsApp, elenco «senza solleciti»',
  'bot:esclusi': 'Concierge WhatsApp, elenco degli esclusi',
  'bot:numeri-mai': 'Concierge WhatsApp, numeri da non contattare mai',
  'unsubscribe-link': 'link di disiscrizione nelle email',
  seed: 'elenco fisso dei contatti da non contattare mai',
};

const LEVEL_TEXT: Record<ContactBlockLevel, string> = {
  noReminders: 'niente promozioni e solleciti',
  doNotContact: 'mai contattare',
};

function day(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: 'numeric', month: 'short', year: 'numeric' }).format(d);
}

/**
 * Blocchi di contatto della persona, letti dal registro per ogni suo recapito. Stesso risultato di
 * `getCustomerContactBlock`, ma senza ricaricare tutto l'archivio: la scheda ha già il cliente.
 * `null` = registro non leggibile in questo momento.
 */
export async function loadContactBlockView(customer: Customer360): Promise<CustomerContactBlockView | null> {
  try {
    const level = (sources: Array<{ level: ContactBlockLevel }>) =>
      sources.reduce<ContactBlockEffectiveLevel>((l, x) => strongerBlockLevel(l, x.level), 'none');
    const contacts: CustomerContactBlockView['contacts'] = await Promise.all([
      ...customer.emails.map(async (email) => {
        const sources = await readContactBlockSources({ email });
        return { kind: 'email' as const, value: email, sources, level: level(sources) };
      }),
      ...customer.phones.map(async (phone) => {
        const sources = await readContactBlockSources({ phone });
        return { kind: 'phone' as const, value: phone, sources, level: level(sources) };
      }),
    ]);
    const operator = (kind: 'email' | 'phone') =>
      contacts.filter((c) => c.kind === kind).flatMap((c) => c.sources.filter((x) => x.source === 'operator'));
    const allOperator = [...operator('email'), ...operator('phone')];
    return {
      noEmail: operator('email').length > 0,
      noWhatsapp: operator('phone').length > 0,
      doNotContact: allOperator.some((x) => x.level === 'doNotContact'),
      note: allOperator.find((x) => x.note)?.note || '',
      level: contacts.reduce<ContactBlockEffectiveLevel>((l, c) => strongerBlockLevel(l, c.level), 'none'),
      contacts,
    };
  } catch (error) {
    console.error(`[crm] registro dei blocchi non leggibile per la scheda ${customer.id}`, error);
    return null;
  }
}

type FormKeep = { customerId: string; locale: string; back: string | null; lingua: string };

function Keep({ customerId, locale, back, lingua }: FormKeep) {
  return (
    <>
      <input type="hidden" name="customerId" value={customerId} />
      <input type="hidden" name="locale" value={locale} />
      {back && <input type="hidden" name="back" value={back} />}
      {lingua && <input type="hidden" name="lingua" value={lingua} />}
    </>
  );
}

const CHECK_LABEL = { display: 'flex', gap: 10, alignItems: 'center', minHeight: 44, fontWeight: 400 } as const;
const CHECK_BOX = { width: 20, height: 20, flex: '0 0 auto' } as const;

export function ContactBlockSection({
  customer,
  view,
  keep,
}: {
  customer: Customer360;
  view: CustomerContactBlockView | null;
  keep: FormKeep;
}) {
  const hasContacts = customer.emails.length + customer.phones.length > 0;
  const external = (view?.contacts || [])
    .map((c) => ({ ...c, sources: c.sources.filter((s) => s.source !== 'operator') }))
    .filter((c) => c.sources.length > 0);

  return (
    <section id="contatti-consentiti" className="c360-card" aria-labelledby="c360-contatti-consentiti">
      <h2 id="c360-contatti-consentiti" className="c360-display">
        Contatti consentiti
      </h2>
      {!view ? (
        <p className="c360-notice" role="alert">
          Il registro dei blocchi non è leggibile in questo momento: ricarica la pagina tra poco. Finché non si legge,
          gli invii da questa scheda vengono rifiutati.
        </p>
      ) : !hasContacts ? (
        <p className="c360-muted">Questa scheda non ha ancora un&apos;email o un numero WhatsApp: non c&apos;è nulla da bloccare.</p>
      ) : (
        <form action={saveContactBlockAction} style={{ display: 'grid', gap: 6 }}>
          <Keep {...keep} />
          <p className="c360-muted" style={{ margin: 0 }}>
            Vale per tutti i recapiti di questa persona. Con «mai contattare» non partono nemmeno ricevute e biglietti: restano solo gli avvisi allo staff.
          </p>
          <label style={CHECK_LABEL}>
            <input type="checkbox" name="noEmail" defaultChecked={view.noEmail} style={CHECK_BOX} />
            Niente email promozionali e solleciti
          </label>
          <label style={CHECK_LABEL}>
            <input type="checkbox" name="noWhatsapp" defaultChecked={view.noWhatsapp} style={CHECK_BOX} />
            Niente WhatsApp promozionali e solleciti
          </label>
          <label style={{ ...CHECK_LABEL, fontWeight: 600, color: '#b52d16' }}>
            <input type="checkbox" name="doNotContact" defaultChecked={view.doNotContact} style={CHECK_BOX} />
            Mai contattare (nessun messaggio automatico; a mano solo con conferma)
          </label>
          <label>
            Nota (chi l&apos;ha chiesto e perché)
            <input type="text" name="note" maxLength={300} defaultValue={view.note} />
          </label>
          <div>
            <CrmSubmitButton className="c360-btn">Salva contatti consentiti</CrmSubmitButton>
          </div>
        </form>
      )}
      {external.length > 0 && (
        <div style={{ marginTop: 14, borderTop: '1px solid #e7e5e4', paddingTop: 12 }}>
          <h3 style={{ marginTop: 0 }}>Blocchi arrivati da altre fonti (sola lettura)</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
            {external.map((c) => (
              <li key={`${c.kind}-${c.value}`}>
                <strong>{c.kind === 'phone' ? `+${c.value}` : c.value}</strong>
                <ul style={{ margin: '2px 0 0', paddingLeft: 18 }}>
                  {c.sources.map((s) => (
                    <li key={`${s.source}-${s.at}`}>
                      <span className={`c360-badge c360-badge--${s.level === 'doNotContact' ? 'urgent' : 'warn'}`}>
                        {LEVEL_TEXT[s.level]}
                      </span>{' '}
                      {SOURCE_TEXT[s.source] || s.source}
                      {day(s.at) ? `, dal ${day(s.at)}` : ''}
                      {s.note ? `. Nota: ${s.note}` : ''}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="c360-muted" style={{ marginBottom: 0 }}>
            Questi blocchi si tolgono solo dalla loro origine (elenchi del Concierge o nuova iscrizione del cliente).
          </p>
        </div>
      )}
    </section>
  );
}

type SharedContact = {
  token: string;
  label: string;
  separated: boolean;
  /** Con chi compare: nomi e recapiti diversi trovati su ordini e carrelli. */
  seenWith: string[];
};

/**
 * Recapiti che tengono unite persone forse diverse: un'email usata con più numeri WhatsApp o un numero
 * usato con più email, tra ordini e carrelli della scheda. Più i recapiti già separati dall'operatore.
 */
export function sharedContactsOf(customer: Customer360, noMergeTokens: ReadonlySet<string>): SharedContact[] {
  const records = [
    ...customer.orders.map((o) => ({ name: o.customer.fullName, email: o.customer.email, phone: o.customer.whatsapp })),
    ...customer.carts.map((c) => ({ name: c.customer?.fullName || '', email: c.customer?.email || '', phone: c.customer?.whatsapp || '' })),
  ].map((r) => ({
    name: (r.name || '').trim(),
    email: normalizeCustomerEmail(r.email),
    phone: normalizeWhatsappDigits(r.phone),
  }));

  const out: SharedContact[] = [];
  const consider = (kind: 'email' | 'phone', value: string) => {
    const token = identityToken(kind, value);
    if (!token) return;
    const mine = records.filter((r) => (kind === 'email' ? r.email === value : r.phone === value));
    const others = new Map<string, Set<string>>();
    for (const r of mine) {
      const other = kind === 'email' ? r.phone : r.email;
      if (!other) continue;
      if (!others.has(other)) others.set(other, new Set());
      if (r.name) others.get(other)!.add(r.name);
    }
    const separated = noMergeTokens.has(token);
    if (others.size < 2 && !separated) return;
    out.push({
      token,
      label: kind === 'phone' ? `+${value}` : value,
      separated,
      seenWith: [...others.entries()].map(
        ([other, names]) => `${[...names].join(' / ') || 'senza nome'} (${kind === 'email' ? `+${other}` : other})`,
      ),
    });
  };
  for (const email of customer.emails) consider('email', email);
  for (const phone of customer.phones) consider('phone', phone);
  return out;
}

export function SharedContactsSection({
  customer,
  noMergeTokens,
  keep,
}: {
  customer: Customer360;
  noMergeTokens: ReadonlySet<string>;
  keep: FormKeep;
}) {
  const shared = sharedContactsOf(customer, noMergeTokens);
  return (
    <section id="recapiti-in-comune" className="c360-card" aria-labelledby="c360-recapiti-in-comune">
      <h2 id="c360-recapiti-in-comune" className="c360-display">
        Recapiti in comune
      </h2>
      {shared.length === 0 ? (
        <p className="c360-muted">
          Nessun recapito in comune: ogni email e ogni numero di questa scheda risulta usato da una sola persona.
        </p>
      ) : (
        <>
          <p className="c360-muted" style={{ marginTop: 0 }}>
            Il CRM unisce in una scheda chi usa la stessa email o lo stesso numero. Se un recapito è di due persone
            diverse (una segretaria, un amico che prenota per tutti), separalo: le schede non si uniranno più su quel
            recapito.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
            {shared.map((s) => (
              <li key={s.token} style={{ borderBottom: '1px solid #e7e5e4', paddingBottom: 10, display: 'grid', gap: 6 }}>
                <div className="c360-row">
                  <strong style={{ overflowWrap: 'anywhere' }}>{s.label}</strong>
                  {s.separated && <span className="c360-badge c360-badge--warn">separato: non unisce più le schede</span>}
                </div>
                {s.seenWith.length > 0 && (
                  <p className="c360-muted" style={{ margin: 0, overflowWrap: 'anywhere' }}>
                    Usato con: {s.seenWith.join('; ')}
                  </p>
                )}
                <form action={separateSharedContactAction}>
                  <Keep {...keep} />
                  <input type="hidden" name="token" value={s.token} />
                  <input type="hidden" name="mode" value={s.separated ? 'undo' : 'separate'} />
                  <CrmSubmitButton className="c360-btn c360-btn--ghost">
                    {s.separated ? 'Annulla: è la stessa persona' : 'Non è la stessa persona'}
                  </CrmSubmitButton>
                </form>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
