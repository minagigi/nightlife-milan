import { nameKey } from '@/lib/crmIdentity';
import { INGRESSI_EVENTS, bookingOf, loadIngressi, ticketStatusLabel } from '@/lib/ingressi';

export type GuestLists = Array<{ event: (typeof INGRESSI_EVENTS)[number]; list: Awaited<ReturnType<typeof loadIngressi>> | null }>;

export const loadGuestLists = (): Promise<GuestLists> =>
  Promise.all(
    INGRESSI_EVENTS.filter((event) => event.id !== 'prova').map(async (event) => ({
      event,
      list: await loadIngressi(event).catch(() => null),
    })),
  );

/** Nomi dati per la serata, quante persone sono e chi si aggiunge: si leggono dalla lista degli ingressi. */
export default function CustomerGuestList({ lists, phones, holder, crmPath }: { lists: GuestLists; phones: string[]; holder: string; crmPath: string }) {
  return lists.map(({ event, list }) => {
    if (!list) {
      return (
        <p key={event.id} className="c360-notice" role="status">
          La lista di {event.name} non si è caricata: ricarica la pagina per vedere i nomi.
        </p>
      );
    }
    const booking = bookingOf(list.tickets, phones, holder);
    if (!booking) return null;
    const isHolder = (name: string) => nameKey(name) === nameKey(holder);
    // Se chi scrive non è tra i nomi, non si sa chi «si aggiunge» a chi.
    const labelled = !booking.invitedOnly && booking.guests.some((t) => isHolder(t.name));
    const count = (n: number) => `${n} ${n === 1 ? 'persona' : 'persone'}`;
    return (
      <section key={event.id} className="c360-card" aria-label={`In lista per ${event.name}`}>
        <h2 className="c360-display">In lista per la serata</h2>
        <p style={{ margin: '0 0 4px' }}>{event.name}</p>
        <p style={{ margin: '0 0 12px', fontSize: 20, fontWeight: 700 }}>
          {booking.invitedOnly ? 'QR d’invito mandato, non ha ancora risposto' : `Prenotazione per ${count(booking.people)}`}
        </p>
        <table className="c360-breakdown">
          <tbody>
            {booking.guests.map((t) => (
              <tr key={t.code}>
                <td style={{ overflowWrap: 'anywhere' }}>
                  <b>{t.name}</b>
                  {labelled && (isHolder(t.name) ? ', ha prenotato' : ', si aggiunge')}
                  {t.table ? ` · ${t.table}` : ''}
                </td>
                <td>{ticketStatusLabel(t, list.entries[t.code])}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {booking.missing > 0 && <p style={{ margin: '12px 0 0' }}>Manca ancora il nome di {count(booking.missing)}.</p>}
        <p style={{ margin: '12px 0 0' }}>
          <a href={`${crmPath}/ingressi?${new URLSearchParams({ v: 'lista', e: event.id, q: `+${phones[0] || ''}` }).toString()}`}>Apri in Ingressi QR</a>
        </p>
      </section>
    );
  });
}
