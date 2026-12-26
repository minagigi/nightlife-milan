import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import { INGRESSI_EVENTS, loadIngressi } from '@/lib/ingressi';
import { fetchLiveLeads, syncMetaLeads } from '@/lib/metaLeads';
import { filterByQr, filterFormLeads, formLeadsCsv, listFormLeads, mergeFormLeads, parseLeadFilters, qrLookup } from '@/lib/metaLeadsList';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 120;

/** Elenco per Excel con l'inserzione di provenienza, solo per chi ha la sessione del CRM. Non scrive niente. */
export async function GET(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: false, mutating: false });
  if (denied) return denied;
  const filters = parseLeadFilters(Object.fromEntries(new URL(request.url).searchParams));
  try {
    const [{ configured, incomplete, leads }, { tickets, entries }] = await Promise.all([listFormLeads(), loadIngressi(INGRESSI_EVENTS[0])]);
    // Un file a metà sembrerebbe completo: meglio nessun file.
    if (!configured || incomplete) return privateJson({ ok: false, error: 'ELENCO_INCOMPLETO' }, 502);
    const lookup = qrLookup(tickets, entries);
    const rows = filterByQr(filterFormLeads(mergeFormLeads(leads, tickets), filters), filters.qr, lookup);
    return new Response(formLeadsCsv(rows, lookup), {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="lead-da-moduli.csv"',
        'Cache-Control': 'private, no-store',
      },
    });
  } catch (error) {
    const code = error instanceof Error && error.message.startsWith('GRAPH_') ? error.message : 'LETTURA_FALLITA';
    console.error('[meta-leads] elenco', code);
    return privateJson({ ok: false, error: code }, 502);
  }
}

/** Legge i contatti dei moduli lead di Meta e li salva nel CRM (crm_sync.py). Con ?live=1 dà solo quelli appena arrivati. */
export async function POST(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: true });
  if (denied) return denied;
  try {
    const live = new URL(request.url).searchParams.get('live') === '1';
    return privateJson({ ok: true, ...(live ? await fetchLiveLeads() : await syncMetaLeads()) }, 200);
  } catch (error) {
    const code = error instanceof Error && error.message.startsWith('GRAPH_') ? error.message : 'SYNC_FAILED';
    console.error('[meta-leads]', code);
    return privateJson({ ok: false, error: code }, 502);
  }
}
