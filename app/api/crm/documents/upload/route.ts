import { NextResponse } from 'next/server';
import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import { resolveRequestOrigin } from '@/lib/crmAuthVault';
import { updateCustomerProfile } from '@/lib/crmCustomer360';
import { storeOrderDocument } from '@/lib/crmDocuments';
import { isCustomerId } from '@/lib/crmIdentity';
import { getOrderById, saveOrder } from '@/lib/single-pass/store';
import type { CrmOrderDocumentMeta } from '@/lib/single-pass/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Caricamento di biglietti e documenti (PDF, PNG, JPG, WebP) dal modulo della scheda cliente. */
export async function POST(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: false, mutating: true });
  if (denied) return denied;

  const form = await request.formData();
  const customerId = String(form.get('customerId') || '');
  const orderId = String(form.get('orderId') || '');
  const locale = /^[a-z]{2}$/.test(String(form.get('locale') || '')) ? String(form.get('locale')) : 'it';
  const order = orderId ? await getOrderById(orderId) : null;
  if (!isCustomerId(customerId) || !order) return privateJson({ ok: false, error: 'ORDER_NOT_FOUND' }, 404);

  const files = form.getAll('files').filter((f): f is File => typeof f === 'object' && f !== null && 'arrayBuffer' in f);
  const stored: CrmOrderDocumentMeta[] = [];
  const errors: string[] = [];
  for (const file of files.slice(0, 10)) {
    if (!file.size) continue;
    const res = await storeOrderDocument({
      customerId,
      orderId: order.id,
      filename: file.name || 'documento',
      bytes: Buffer.from(await file.arrayBuffer()),
    });
    if (res.ok) stored.push(res.meta);
    else errors.push(`${file.name}: ${res.error}`);
  }

  if (stored.length) {
    const fresh = (await getOrderById(order.id)) || order;
    await saveOrder({ ...fresh, documents: [...(fresh.documents || []), ...stored], updatedAt: new Date().toISOString() });
    await updateCustomerProfile(customerId, (p) => {
      for (const d of stored) {
        p.activity.unshift({ at: d.uploadedAt, kind: 'documento', text: `Caricato ${d.filename}`, orderId: order.id });
      }
    });
  }

  const back = new URL(`/${locale}/crm/customer/${customerId}`, resolveRequestOrigin(request));
  back.searchParams.set('upload', errors.length ? `err:${errors.join(' | ').slice(0, 160)}` : `ok:${stored.length}`);
  back.hash = `ordine-${order.id}`;
  return NextResponse.redirect(back, 303);
}
