import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import { syncAllStripeSales } from '@/lib/single-pass/stripeExternalSync';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 300;

/**
 * Import di tutte le vendite e i link Stripe (sito, Concierge, Payment Link) a lotti.
 * `silentBackfill` è attivo per difetto: nessun avviso parte durante un import storico.
 */
export async function POST(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: true });
  if (denied) return denied;
  let body: { silentBackfill?: boolean; maxPages?: number; startingAfter?: string | null; includePaymentLinks?: boolean } = {};
  try {
    body = (await request.json()) as typeof body;
  } catch {
    body = {};
  }
  const summary = await syncAllStripeSales({
    silentBackfill: body.silentBackfill !== false,
    maxPages: body.maxPages,
    startingAfter: body.startingAfter || null,
    includePaymentLinks: body.includePaymentLinks,
  });
  return privateJson(summary, summary.ok ? 200 : 502);
}
