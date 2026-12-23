import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import { cancelTicket, findEvent, ingressiStats, issueTickets, loadIngressi, peopleTotals, readCode, readIssueInput } from '@/lib/ingressi';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

/** Lista della serata: JSON per il concierge, CSV per Excel. */
export async function GET(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: false });
  if (denied) return denied;
  const params = new URL(request.url).searchParams;
  const event = findEvent(params.get('e'));
  if (!event) return privateJson({ ok: false, error: 'EVENTO' }, 404);
  const { tickets, entries } = await loadIngressi(event);
  if (params.get('format') !== 'csv') {
    return privateJson({ ok: true, event: event.id, stats: ingressiStats(tickets, entries), tickets, entries }, 200);
  }
  // Un nome che inizia con = + - @ diventerebbe una formula in Excel.
  const cell = (v: string) => `"${(/^[=+\-@]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
  const time = (iso?: string) => (iso ? new Date(iso).toLocaleString('it-IT', { timeZone: 'Europe/Rome' }) : '');
  const rows = tickets.map((t) =>
    [t.name, t.sex === 'D' ? 'Donna' : t.sex === 'U' ? 'Uomo' : '', t.table || 'Ingresso', t.invite && t.status === 'valido' ? 'invitato, non ha ancora risposto' : t.door && t.status === 'valido' ? 'paga all’ingresso' : t.status, t.party ? String(t.party) : '', entries[t.code] ? 'Venuto' : 'Non venuto', time(entries[t.code]?.at), t.referent, t.phone, t.code]
      .map(cell)
      .join(';'),
  );
  const head = 'Nome;Sesso;Tipo;Stato;Persone della prenotazione;Presenza;Ora ingresso;Referente;WhatsApp;Codice';
  const p = peopleTotals(tickets);
  const totals = ['', `"Persone in tutto";${p.totale}`, `"Hanno risposto";${p.confermate}`, `"Invitate, non hanno ancora risposto";${p.invitate}`, `"Di cui senza nome";${p.senzaNome}`];
  return new Response(`\uFEFF${[head, ...rows, ...totals].join('\r\n')}`, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="ingressi-${event.id}.csv"`,
      'Cache-Control': 'private, no-store',
    },
  });
}

/** Il concierge WhatsApp registra i nomi e riceve i codici; ripetere la stessa richiesta non crea doppioni. */
export async function POST(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: true });
  if (denied) return denied;
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (body?.action === 'annulla') {
    const done = await cancelTicket(readCode(body.code));
    return privateJson({ ok: done }, done ? 200 : 404);
  }
  const event = findEvent(body?.event);
  const input = readIssueInput(body);
  if (!event || !input) return privateJson({ ok: false, error: 'DATI' }, 400);
  try {
    const tickets = await issueTickets(event, input);
    return privateJson({ ok: true, tickets: tickets.map(({ code, name, sex, table, status, payment, door }) => ({ code, name, sex, table, status, paid: Boolean(payment) && payment === input.payment, door: Boolean(door) })) }, 200);
  } catch (error) {
    console.error('[ingressi]', error instanceof Error ? error.message : 'errore');
    return privateJson({ ok: false, error: 'NON_SALVATO' }, 503);
  }
}
