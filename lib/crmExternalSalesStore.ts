// Salvataggio delle vendite fuori dal sito (bonifico, Xceed, pagato al locale) registrate a mano nel CRM.
import { buildExternalSaleOrder, validateExternalSale, type ExternalSaleInput } from '@/lib/crmExternalSales';
import { updateCustomerProfile } from '@/lib/crmCustomer360';
import { customerIdForOrder } from '@/lib/crmIdentity';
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
