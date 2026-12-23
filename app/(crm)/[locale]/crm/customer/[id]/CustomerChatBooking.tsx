import { chatBookingView, sameVenue, type ChatBooking, type PaidNight } from '@/lib/crmChatBooking';
import type { CrmConciergeLead } from '@/lib/crmCustomer360';
import { parseEventDateToIso } from '@/lib/eventDateParse';
import { bookingOf } from '@/lib/ingressi';
import type { GuestLists } from './CustomerGuestList';

type Props = { lead: CrmConciergeLead | undefined; holder: string; phones: string[]; paid: PaidNight[]; lists: GuestLists };

/** La serata di cui parla in chat e quelle che ha già prenotato: quante persone sono e chi si aggiunge. */
export default function CustomerChatBookings({ lead, holder, phones, paid, lists }: Props) {
  // Chi è in lista agli Ingressi QR ha già il suo riquadro, con i biglietti.
  const inGuestList = (b: ChatBooking) =>
    lists.some(({ event, list }) => {
      const here = parseEventDateToIso(b.date) === event.opens.slice(0, 10) && (sameVenue(b.venue, event.name) || sameVenue(b.event, event.name));
      const listed = here && list ? bookingOf(list.tickets, phones, holder) : null;
      return Boolean(listed && !listed.invitedOnly);
    });
  const nights = [
    ...(lead?.booking ? [{ night: lead.booking, view: chatBookingView(lead.booking, holder, paid) }] : []),
    ...(lead?.otherNights || []).map((night) => ({ night, view: chatBookingView(night, holder, paid) })).filter(({ view }) => view.confirmed),
  ];
  return nights
    .filter(({ night }) => !inGuestList(night))
    .map(({ night, view }) => <Night key={`${night.venue}|${night.date}|${night.party}`} view={view} />);
}

/** `.c360-breakdown` allinea a destra e non manda a capo l'ultima colonna, pensata per i prezzi: qui ce n'è una sola, di nomi. */
const NAME_CELL = { textAlign: 'left', whiteSpace: 'normal', fontWeight: 400, overflowWrap: 'anywhere' } as const;

function Night({ view }: { view: ReturnType<typeof chatBookingView> }) {
  return (
    <section className="c360-card" aria-label={view.title}>
      <h2 className="c360-display">{view.confirmed ? 'Serata prenotata' : 'Serata chiesta in chat'}</h2>
      {view.where && <p style={{ margin: '0 0 4px' }}>{view.where}</p>}
      <p style={{ margin: '0 0 12px', fontSize: 20, fontWeight: 700 }}>{view.title}</p>
      {view.guests.length > 0 && (
        <table className="c360-breakdown">
          <tbody>
            <tr>
              <td style={NAME_CELL}>
                <b>{view.holder}</b>, {view.confirmed ? 'ha prenotato' : 'ha scritto'}
              </td>
            </tr>
            {view.guests.map((name) => (
              <tr key={name}>
                <td style={NAME_CELL}>
                  <b>{name}</b>, si aggiunge
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {/* A chi ha solo chiesto informazioni i nomi non servono ancora. */}
      {view.missing > 0 && (view.confirmed || view.guests.length > 0) && (
        <p style={{ margin: view.guests.length ? '12px 0 0' : 0 }}>
          Manca ancora il nome di {view.missing} {view.missing === 1 ? 'persona' : 'persone'}.
        </p>
      )}
    </section>
  );
}
