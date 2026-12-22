// Sezioni della scheda 360 lette da più fonti: consensi e presenze Eventbrite, origine degli ordini,
// giorni dall'ultima interazione, Instagram, «Portato da» e livello VIP (questi ultimi modificabili).
import type { Customer360, CrmCustomerProfile } from '@/lib/crmCustomer360';
import { eventbriteStatusLabel } from '@/lib/crmEventbriteLabels';
import { normalizeCustomerEmail } from '@/lib/crmIdentity';
import { CRM_VIP_LABELS } from '@/lib/crmListParams';
import type { CrmAttendance, CrmContact, CrmDatabase, CrmPermission } from '@/lib/crmModel';
import { profileExtra } from '@/lib/crmProfileExtra';
import { readCrmDatabase } from '@/lib/crmStore';
import { normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';
import type { SinglePassOrder } from '@/lib/single-pass/types';
import CrmSubmitButton from '@/components/crm/CrmSubmitButton';
import { saveCustomerPreferencesAction, saveCustomerProfileExtraAction } from '../profile-extra-actions';

function dateTime(iso: string | null | undefined): string {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  return new Intl.DateTimeFormat('it-IT', {
    timeZone: 'Europe/Rome',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

const PERMISSION_TEXT: Record<CrmPermission['status'], { text: string; tone: string }> = {
  opted_in: { text: 'Marketing consentito', tone: 'ok' },
  not_opted_in: { text: 'Solo messaggi sulla prenotazione', tone: 'muted' },
  opted_out: { text: 'Disiscritto', tone: 'urgent' },
};

const PERMISSION_SOURCE: Record<CrmPermission['source'], string> = {
  eventbrite: 'da Eventbrite',
  manual: 'impostato a mano',
  none: 'nessuna fonte',
};

const SALES_SOURCE_TEXT: Record<string, string> = {
  website_checkout: 'Checkout del sito',
  whatsapp_concierge_stripe: 'Concierge WhatsApp (link di pagamento)',
  stripe_payment_link: 'Link di pagamento',
  stripe_other: 'Pagamento diretto',
  bank_transfer_direct: 'Bonifico (registrato nel CRM)',
  xceed_external: 'Xceed (registrato nel CRM)',
  venue_direct: 'Pagato al locale (registrato nel CRM)',
};

/** Giorni interi trascorsi da una data ISO (0 = oggi). */
export function daysSince(iso: string | null | undefined, now: Date = new Date()): number | null {
  if (!iso) return null;
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return null;
  return Math.max(0, Math.floor((now.getTime() - t) / 86_400_000));
}

function matchContacts(db: CrmDatabase, customer: Customer360): CrmContact[] {
  const emails = new Set(customer.emails.map(normalizeCustomerEmail).filter(Boolean));
  const phones = new Set(customer.phones.map(normalizeWhatsappDigits).filter(Boolean));
  return Object.values(db.contacts).filter((c) => {
    const em = normalizeCustomerEmail(c.email);
    const ph = normalizeWhatsappDigits(c.phone);
    return (em && emails.has(em)) || (ph && phones.has(ph)) || customer.aliasIds.includes(c.id);
  });
}

function originLines(orders: SinglePassOrder[]): Array<{ id: string; text: string }> {
  return orders
    .toSorted((a, b) => a.createdAt.localeCompare(b.createdAt))
    .slice(0, 6)
    .map((o) => {
      const a = o.attribution;
      const utm = [a?.utmSource, a?.utmMedium, a?.utmCampaign].filter(Boolean).join(' / ');
      const parts = [
        SALES_SOURCE_TEXT[o.salesSource || 'website_checkout'] || 'Checkout del sito',
        utm ? `UTM ${utm}` : a?.initialReferrer ? `da ${a.initialReferrer}` : a ? 'accesso diretto' : '',
        a?.firstLandingPath ? `entrata su ${a.firstLandingPath}` : '',
        a?.ipCountry ? `paese ${a.ipCountry}` : '',
        a?.deviceType ? (a.deviceType === 'mobile' ? 'da smartphone' : 'da computer') : '',
      ].filter(Boolean);
      return { id: o.id, text: `${dateTime(o.createdAt)} · ${o.id}: ${parts.join(', ')}` };
    });
}

export default async function CustomerExtraSections({
  customer,
  profile,
  locale,
  back,
  lingua = '',
}: {
  customer: Customer360;
  profile: CrmCustomerProfile | null;
  locale: string;
  back: string | null;
  /** Lingua dei messaggi scelta a mano nella scheda: si conserva dopo il salvataggio. */
  lingua?: string;
}) {
  let db: CrmDatabase | null = null;
  try {
    db = await readCrmDatabase({ allowCachedFallbackOn5xx: true });
  } catch {
    db = null;
  }
  const contacts = db ? matchContacts(db, customer) : [];
  const contactIds = new Set(contacts.map((c) => c.id));
  const attendances: CrmAttendance[] = db
    ? Object.values(db.attendances)
        .filter((a) => contactIds.has(a.contactId))
        .sort((a, b) => (b.eventStartUtc || b.registeredAt).localeCompare(a.eventStartUtc || a.registeredAt))
    : [];
  const checkIns = attendances.filter((a) => a.checkedIn && !a.cancelled && !a.refunded).length;
  const extra = profileExtra(profile);
  const lastDays = daysSince(customer.lastContactAt);
  const origins = originLines(customer.orders);

  return (
    <>
      <div className="c360-grid-2">
        <section className="c360-card" aria-labelledby="c360-consensi">
          <h2 id="c360-consensi" className="c360-display">
            Consensi e contatti
          </h2>
          {contacts.length === 0 ? (
            <p className="c360-muted">
              Nessun consenso registrato: il cliente non compare nell&apos;anagrafica Eventbrite con questa email o
              questo telefono.
            </p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
              {contacts.map((c) => (
                <li key={c.id} style={{ borderBottom: '1px solid #e7e5e4', paddingBottom: 8 }}>
                  <p style={{ margin: '0 0 6px', fontWeight: 600 }}>{c.email || c.phone || c.name}</p>
                  <div className="c360-row">
                    <span className={`c360-badge c360-badge--${PERMISSION_TEXT[c.emailMarketing.status].tone}`}>
                      Email: {PERMISSION_TEXT[c.emailMarketing.status].text}
                    </span>
                    <span className={`c360-badge c360-badge--${PERMISSION_TEXT[c.whatsappMarketing.status].tone}`}>
                      WhatsApp: {PERMISSION_TEXT[c.whatsappMarketing.status].text}
                    </span>
                  </div>
                  <p className="c360-muted" style={{ margin: '4px 0 0' }}>
                    Email {PERMISSION_SOURCE[c.emailMarketing.source]} ({dateTime(c.emailMarketing.updatedAt)}) ·
                    WhatsApp {PERMISSION_SOURCE[c.whatsappMarketing.source]}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <dl className="c360-form-grid" style={{ marginTop: 12 }}>
            <div>
              <dt className="c360-muted">Ultima interazione</dt>
              <dd style={{ margin: 0, fontWeight: 600 }}>
                {lastDays === null
                  ? 'mai registrata'
                  : lastDays === 0
                    ? 'oggi'
                    : `${lastDays} ${lastDays === 1 ? 'giorno' : 'giorni'} fa`}
              </dd>
            </div>
            <div>
              <dt className="c360-muted">Instagram</dt>
              <dd style={{ margin: 0, fontWeight: 600 }}>
                {extra.instagram ? (
                  <a href={`https://www.instagram.com/${extra.instagram}/`} target="_blank" rel="noreferrer">
                    @{extra.instagram}
                  </a>
                ) : (
                  'non indicato'
                )}
              </dd>
            </div>
            <div>
              <dt className="c360-muted">Portato da</dt>
              <dd style={{ margin: 0, fontWeight: 600 }}>{extra.broughtBy || 'non indicato'}</dd>
            </div>
            <div>
              <dt className="c360-muted">Livello</dt>
              <dd style={{ margin: 0, fontWeight: 600 }}>{CRM_VIP_LABELS[extra.vipLevel]}</dd>
            </div>
          </dl>
        </section>

        <section className="c360-card" aria-labelledby="c360-portato">
          <h2 id="c360-portato" className="c360-display">
            Portato da e livello VIP
          </h2>
          <form action={saveCustomerProfileExtraAction} className="c360-form-grid">
            <input type="hidden" name="customerId" value={customer.id} />
            <input type="hidden" name="locale" value={locale} />
            {back && <input type="hidden" name="back" value={back} />}
            {lingua && <input type="hidden" name="lingua" value={lingua} />}
            <label className="c360-span">
              Portato da (referente o promoter)
              <input
                type="text"
                name="broughtBy"
                maxLength={120}
                defaultValue={extra.broughtBy || ''}
                placeholder="Es. Marco PR Just Me"
              />
            </label>
            <label>
              Livello
              <select name="vipLevel" defaultValue={extra.vipLevel}>
                <option value="none">Nessuno</option>
                <option value="vip">VIP</option>
                <option value="vvip">VVIP</option>
              </select>
            </label>
            <label>
              Instagram
              <input
                type="text"
                name="instagram"
                defaultValue={extra.instagram ? `@${extra.instagram}` : ''}
                placeholder="@nomeutente"
              />
            </label>
            <p className="c360-span c360-muted" style={{ margin: 0 }}>
              Il livello compare anche nei tag (VIP / VVIP) ed è filtrabile nella lista contatti.
            </p>
            <div className="c360-span">
              <CrmSubmitButton className="c360-btn">Salva profilo</CrmSubmitButton>
            </div>
          </form>
        </section>
      </div>

      <section id="c360-preferenze" className="c360-card" aria-labelledby="c360-preferenze-titolo">
        <h2 id="c360-preferenze-titolo" className="c360-display">
          Ospiti e preferenze
        </h2>
        <form action={saveCustomerPreferencesAction} className="c360-form-grid">
          <input type="hidden" name="customerId" value={customer.id} />
          <input type="hidden" name="locale" value={locale} />
          {back && <input type="hidden" name="back" value={back} />}
          {lingua && <input type="hidden" name="lingua" value={lingua} />}
          <label className="c360-span">
            Ospiti abituali (nomi o quante persone porta di solito)
            <textarea
              name="guests"
              maxLength={600}
              defaultValue={extra.guests || ''}
              placeholder="Es. viene con la moglie Anna e due amici, di solito in 4"
              style={{ minHeight: 70 }}
            />
          </label>
          <label>
            Locale preferito
            <input type="text" name="prefVenue" maxLength={160} defaultValue={extra.preferences?.venue || ''} />
          </label>
          <label>
            Tavolo preferito
            <input
              type="text"
              name="prefTable"
              maxLength={160}
              defaultValue={extra.preferences?.table || ''}
              placeholder="Es. vicino alla consolle, mai accanto all'ingresso"
            />
          </label>
          <label className="c360-span">
            Bottiglie e bevande
            <input
              type="text"
              name="prefBottles"
              maxLength={200}
              defaultValue={extra.preferences?.bottles || ''}
              placeholder="Es. Belvedere e champagne, niente gin"
            />
          </label>
          <label className="c360-span">
            Altre preferenze
            <textarea
              name="prefNotes"
              maxLength={1000}
              defaultValue={extra.preferences?.notes || ''}
              placeholder="Allergie, ricorrenze, cose da evitare"
              style={{ minHeight: 70 }}
            />
          </label>
          <div className="c360-span">
            <CrmSubmitButton className="c360-btn">Salva ospiti e preferenze</CrmSubmitButton>
          </div>
        </form>
      </section>

      <div className="c360-grid-2">
        <section className="c360-card" aria-labelledby="c360-origine">
          <h2 id="c360-origine" className="c360-display">
            Canale d&apos;origine
          </h2>
          {origins.length === 0 ? (
            <p className="c360-muted">
              {customer.profile?.source === 'whatsapp'
                ? 'Lead arrivato dal Concierge WhatsApp, senza ordini sul sito.'
                : customer.profile?.source === 'manuale'
                  ? 'Cliente inserito a mano nel CRM, senza ordini sul sito.'
                  : 'Nessun ordine con dati di provenienza.'}
            </p>
          ) : (
            <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 6 }}>
              {origins.map((line) => (
                <li key={line.id}>{line.text}</li>
              ))}
            </ul>
          )}
        </section>

        <section className="c360-card" aria-labelledby="c360-presenze">
          <h2 id="c360-presenze" className="c360-display">
            Presenze Eventbrite ({attendances.length})
          </h2>
          {attendances.length === 0 ? (
            <p className="c360-muted">Nessuna presenza Eventbrite collegata a questo cliente.</p>
          ) : (
            <>
              <p className="c360-muted" style={{ marginTop: 0 }}>
                {new Set(attendances.map((a) => a.eventbriteEventId)).size} eventi · {checkIns} check-in
              </p>
              <ol className="c360-timeline">
                {attendances.slice(0, 40).map((a) => (
                  <li key={a.id}>
                    <span className="c360-muted">{dateTime(a.eventStartUtc || a.registeredAt)}</span>
                    <span>
                      <strong>{a.eventName}</strong>
                      {a.venueName ? ` · ${a.venueName}` : ''}
                      {a.ticketClassName ? ` · ${a.ticketClassName}` : ''} · {eventbriteStatusLabel(a)}
                      {a.checkedIn ? ' ✓' : ''}
                    </span>
                  </li>
                ))}
              </ol>
              {attendances.length > 40 && (
                <p className="c360-muted">Mostrate le 40 presenze più recenti su {attendances.length}.</p>
              )}
            </>
          )}
        </section>
      </div>
    </>
  );
}
