import { blockLevel, type ContactBlocks } from './crmConsent';
import type { Customer360 } from './crmCustomer360';
import { vipFilterMatches, vipLevelFromTags, type CrmVipFilter, type CrmVipLevel } from './crmListParams';
import type { CrmContact, CrmPermissionStatus } from './crmModel';

function csvCell(value: string | number | null): string {
  let text = value === null ? '' : String(value);
  if (/^[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

type ExportCustomer = Pick<Customer360, 'fullName' | 'emails' | 'phones' | 'language' | 'profile'>;

export type CrmExportOptions = {
  /** Clienti 360 (lead WhatsApp e acquirenti): servono per il filtro VIP e per `all`. */
  customers?: ExportCustomer[];
  /** Registro dei blocchi: chi è bloccato (qualsiasi livello) non esce mai dall'export. */
  blocks?: ContactBlocks | null;
  /** `?tutti=1`: anche chi non ha dato il consenso marketing, più lead WhatsApp e acquirenti. */
  all?: boolean;
  /** Con `all`: filtra per stato del consenso marketing. Senza `all` vale sempre `opted_in`. */
  marketing?: CrmPermissionStatus | 'all';
  vip?: CrmVipFilter;
};

const digitsOf = (raw: string | null | undefined) => (raw || '').replace(/\D/g, '');

/**
 * CSV dei contatti. Predefinito come prima: solo chi ha il consenso marketing, con in più la colonna
 * telefono in fondo. La colonna `email_marketing_status` è il consenso marketing di ogni riga.
 */
export function crmContactsCsv(contacts: CrmContact[], opts: CrmExportOptions = {}): string {
  const header = [
    'name',
    'email',
    'preferred_language',
    'events',
    'tickets',
    'check_ins',
    'last_event_at',
    'venues',
    'email_marketing_status',
    'phone',
  ];
  const customers = opts.customers || [];
  const vip = opts.vip || 'all';
  const marketing: CrmPermissionStatus | 'all' = opts.all ? opts.marketing || 'all' : 'opted_in';
  const customerByEmail = new Map<string, ExportCustomer>();
  const customerByPhone = new Map<string, ExportCustomer>();
  for (const c of customers) {
    for (const e of c.emails) customerByEmail.set(e.toLowerCase(), c);
    for (const p of c.phones) customerByPhone.set(digitsOf(p), c);
  }
  const vipOf = (email: string | null | undefined, phone: string | null | undefined): CrmVipLevel => {
    const c = customerByEmail.get((email || '').toLowerCase()) || customerByPhone.get(digitsOf(phone));
    return vipLevelFromTags(c?.profile?.tags);
  };
  const blocked = (email: string | null | undefined, phone: string | null | undefined) =>
    Boolean(opts.blocks && blockLevel(opts.blocks, { email, phone }) !== 'none');

  const rows: Array<Array<string | number | null>> = [];
  const seenEmails = new Set<string>();
  const seenPhones = new Set<string>();
  for (const contact of contacts) {
    if (contact.email) seenEmails.add(contact.email.toLowerCase());
    if (contact.phone) seenPhones.add(digitsOf(contact.phone));
    if (!contact.email && !(opts.all && contact.phone)) continue;
    if (marketing !== 'all' && contact.emailMarketing.status !== marketing) continue;
    if (blocked(contact.email, contact.phone)) continue;
    if (!vipFilterMatches(vip, vipOf(contact.email, contact.phone))) continue;
    rows.push([
      contact.name,
      contact.email,
      contact.preferredLocale || contact.stats.locales[0] || '',
      contact.stats.events,
      contact.stats.tickets,
      contact.stats.checkIns,
      contact.stats.lastEventAt,
      contact.stats.venues.join(' | '),
      contact.emailMarketing.status,
      contact.phone || '',
    ]);
  }
  // Lead WhatsApp e acquirenti che non sono tra i contatti Eventbrite: mai con consenso marketing.
  if (opts.all && (marketing === 'all' || marketing === 'not_opted_in')) {
    for (const c of customers) {
      const known =
        c.emails.some((e) => seenEmails.has(e.toLowerCase())) || c.phones.some((p) => seenPhones.has(digitsOf(p)));
      if (known || (c.emails.length === 0 && c.phones.length === 0)) continue;
      if (c.emails.some((e) => blocked(e, null)) || c.phones.some((p) => blocked(null, p))) continue;
      if (!vipFilterMatches(vip, vipLevelFromTags(c.profile?.tags))) continue;
      rows.push([c.fullName, c.emails[0] || '', c.language || '', 0, 0, 0, null, '', 'not_opted_in', c.phones[0] || '']);
    }
  }
  return `\uFEFF${[header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n')}\r\n`;
}
