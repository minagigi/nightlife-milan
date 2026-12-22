// Commissioni PR e vendite fuori dal sito, per gli strumenti dello staff (accesso CRM o segreto macchina).
// Dato riservato: risponde solo con privateJson, mai in cache, mai a una rotta pubblica.
import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import { markExternalSalePaidToVenue, recordExternalSale } from '@/lib/crmExternalSalesStore';
import type { ExternalSaleInput } from '@/lib/crmExternalSales';
import { summarizePrCommissions, type PrOrderCommissionOverride } from '@/lib/crmPrCommissions';
import { patchPrOrderCommission, readPrCommissionState } from '@/lib/crmPrCommissionsStore';
import { listAllOrdersStrict } from '@/lib/single-pass/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: false });
  if (denied) return denied;
  const [orders, state] = await Promise.all([listAllOrdersStrict(1000), readPrCommissionState()]);
  const summary = summarizePrCommissions(orders, state);
  return privateJson({ ok: true, summary, state }, 200);
}

type PatchBody = Partial<Pick<PrOrderCommissionOverride, 'actualSpendCents' | 'spendNote' | 'receivedCents' | 'collected' | 'collectedAt' | 'baseCents' | 'ratePct' | 'note'>>;

function cleanPatch(raw: unknown): PatchBody | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const out: PatchBody = {};
  const cents = (v: unknown) => (v === null ? null : typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < 1e9 ? v : undefined);
  for (const k of ['actualSpendCents', 'receivedCents', 'baseCents'] as const) {
    if (k in r) {
      const v = cents(r[k]);
      if (v === undefined) return null;
      out[k] = v;
    }
  }
  if ('ratePct' in r) {
    const v = r.ratePct;
    if (v !== null && (typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > 100)) return null;
    out.ratePct = v as number | null;
  }
  if ('spendNote' in r) out.spendNote = String(r.spendNote || '').slice(0, 300);
  if ('note' in r) out.note = String(r.note || '').slice(0, 200);
  if ('collected' in r) out.collected = Boolean(r.collected);
  if ('collectedAt' in r) {
    const v = r.collectedAt;
    if (v !== null && (typeof v !== 'string' || !Number.isFinite(Date.parse(v)))) return null;
    out.collectedAt = v as string | null;
  }
  return out;
}

export async function POST(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: true });
  if (denied) return denied;
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return privateJson({ ok: false, error: 'JSON non valido' }, 400);
  if (body.action === 'externalSale') {
    const res = await recordExternalSale(body.sale as ExternalSaleInput);
    if (!res.ok) return privateJson(res, 400);
    return privateJson({ ok: true, orderId: res.order.id, customerId: res.customerId, duplicate: res.duplicate }, 200);
  }
  if (body.action === 'paidToVenue') {
    const orderId = String(body.orderId || '');
    if (!/^NLM-EXT-[A-F0-9]{10}$/.test(orderId)) return privateJson({ ok: false, error: 'Dati non validi' }, 400);
    const res = await markExternalSalePaidToVenue(orderId, body.when === 'serata' ? 'serata' : 'prima');
    if (!res.ok) return privateJson(res, 400);
    return privateJson({ ok: true, orderId, salesSource: res.order.salesSource }, 200);
  }
  if (body.action === 'patchOrder') {
    const orderId = String(body.orderId || '');
    const patch = cleanPatch(body.patch);
    if (!/^[A-Za-z0-9_-]{4,80}$/.test(orderId) || !patch) return privateJson({ ok: false, error: 'Dati non validi' }, 400);
    const next = await patchPrOrderCommission(orderId, patch);
    return privateJson({ ok: true, orderId, override: next }, 200);
  }
  return privateJson({ ok: false, error: 'Azione sconosciuta' }, 400);
}
