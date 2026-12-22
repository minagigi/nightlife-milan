// Salvataggio delle vendite fuori dal sito (bonifico, Xceed, pagato al locale) registrate a mano nel CRM.
import { buildExternalSaleOrder, switchExternalSaleToVenue, validateExternalSale, type ExternalSaleInput } from '@/lib/crmExternalSales';
import { updateCustomerProfile } from '@/lib/crmCustomer360';
import { customerIdForOrder } from '@/lib/crmIdentity';
import { sendGa4OfflinePurchase, sendMetaPurchase } from '@/lib/metaCapi';
import { getOrderById, saveOrder } from '@/lib/single-pass/store';
import type { SinglePassOrder } from '@/lib/single-pass/types';

export async function recordExternalSale(
  input: ExternalSaleInput,
  now: Date = new Date(),
): Promise<{ ok: true; order: SinglePassOrder; customerId: string; duplicate: boolean } | { ok: false; error: string }> {
  const invalid = validateExternalSale(input);
  if (invalid) return { ok: false, error: invalid };
  const order = buildExternalSaleOrder(input, now);
  const existing = await getOrderById(order.id);
  if (existing) return { ok: true, order: existing, customerId: customerIdForOrder(existing), duplicate: true };
  const saved = await saveOrder(order);
  // Conversioni offline: vendita chiusa fuori dal sito, mai vista dal browser.
  await Promise.all([sendMetaPurchase(saved, { now, manual: true }), sendGa4OfflinePurchase(saved, now)]);
  const customerId = customerIdForOrder(saved);
  const euro = `${(saved.totalCents / 100).toFixed(2).replace('.', ',')} €`;
  const how = input.channel === 'xceed' ? 'pagata su Xceed' : input.channel === 'locale' ? 'pagata in serata al locale' : 'pagata con bonifico';
  await updateCustomerProfile(customerId, (p) => {
    p.activity.unshift({
      at: now.toISOString(),
      kind: 'pagamento',
      text: `Ordine ${saved.id}: vendita ${how} registrata nel CRM, ${saved.items[0]?.venueName || ''} ${input.eventDate}, ${euro}`.slice(0, 300),
      orderId: saved.id,
    });
  });
  return { ok: true, order: saved, customerId, duplicate: false };
}

/** Corregge una vendita esterna: pagata dal cliente direttamente al locale, non a noi. */
export async function markExternalSalePaidToVenue(
  orderId: string,
  when: 'prima' | 'serata' = 'prima',
  now: Date = new Date(),
): Promise<{ ok: true; order: SinglePassOrder } | { ok: false; error: string }> {
  const existing = await getOrderById(orderId);
  if (!existing) return { ok: false, error: 'Ordine non trovato' };
  const next = switchExternalSaleToVenue(existing, now, when);
  if (!next) return { ok: false, error: 'Non è una vendita registrata a mano nel CRM' };
  if (next === existing) return { ok: true, order: existing };
  const saved = await saveOrder(next);
  await updateCustomerProfile(customerIdForOrder(saved), (p) => {
    p.activity.unshift({
      at: now.toISOString(),
      kind: 'pagamento',
      text: `Ordine ${saved.id}: il cliente ha pagato direttamente al locale ${when === 'prima' ? 'prima dell’evento' : 'in serata'} (non a Nightlife Milan)`,
      orderId: saved.id,
    });
  });
  return { ok: true, order: saved };
}
