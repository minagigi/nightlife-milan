import { loadBotMemoryCards } from '@/lib/crmBotMemory';
import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

const MAX_PHONES = 20;

/**
 * Carta cliente per il Concierge WhatsApp: { phones: ["39…"] } → { cards: { "39…": carta | null }, errors: ["39…"] }.
 * Sola lettura. I numeri stanno nel corpo, mai nell'indirizzo.
 */
export async function POST(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: false });
  if (denied) return denied;
  const body = (await request.json().catch(() => null)) as { phones?: unknown } | null;
  const phones = Array.isArray(body?.phones) ? [...new Set(body.phones.map(String))] : [];
  if (phones.length === 0 || phones.length > MAX_PHONES || phones.some((p) => !/^\d{6,20}$/.test(p))) {
    return privateJson({ ok: false, error: 'PHONES_INVALID' }, 400);
  }
  return privateJson({ ok: true, ...(await loadBotMemoryCards(phones)) }, 200);
}
