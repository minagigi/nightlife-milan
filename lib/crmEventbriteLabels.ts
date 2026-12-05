// Stati delle presenze Eventbrite in italiano per le schede del CRM.
const STATUS_LABELS: Record<string, string> = {
  attending: 'Presente',
  'checked in': 'Entrato',
  checked_in: 'Entrato',
  'not attending': 'Non presente',
  not_attending: 'Non presente',
  deleted: 'Eliminato',
  transferred: 'Trasferito',
  refunded: 'Rimborsato',
  cancelled: 'Annullato',
  canceled: 'Annullato',
  placed: 'Ordinato',
  pending: 'In attesa',
  unknown: 'Sconosciuto',
};

export function eventbriteStatusLabel(attendance: {
  status: string;
  cancelled?: boolean;
  refunded?: boolean;
  checkedIn?: boolean;
}): string {
  if (attendance.cancelled) return 'Annullato';
  if (attendance.refunded) return 'Rimborsato';
  if (attendance.checkedIn) return 'Entrato';
  const key = (attendance.status || '').trim().toLowerCase();
  return STATUS_LABELS[key] || attendance.status || '-';
}
