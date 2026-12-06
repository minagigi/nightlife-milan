import { NextResponse } from 'next/server';
import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import { resolveRequestOrigin } from '@/lib/crmAuthVault';
import { updateCustomerProfile } from '@/lib/crmCustomer360';
import { storeOrderDocument } from '@/lib/crmDocuments';
import { isCustomerId } from '@/lib/crmIdentity';
import { safeCrmBackHref } from '@/lib/crmListParams';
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
  // Stesso schema di lingua delle azioni della scheda: «en» senza prefisso, accettate anche pt-br e zh-cn.
  const rawLocale = String(form.get('locale') || '').trim();
  const locale = /^[a-z]{2}(?:-[a-z]{2})?$/i.test(rawLocale) ? rawLocale.toLowerCase() : 'it';
  const crmPath = locale === 'en' ? '/crm' : `/${locale}/crm`;
  const order = orderId ? await getOrderById(orderId) : null;
  if (!isCustomerId(customerId) || !order) return privateJson({ ok: false, error: 'ORDER_NOT_FOUND' }, 404);

  const files = form.getAll('files').filter((f): f is File => typeof f === 'object' && f !== null && 'arrayBuffer' in f);
  const stored: CrmOrderDocumentMeta[] = [];
  const errors: string[] = [];
  const withContent = files.filter((f) => f.size > 0);
  // Oltre il decimo file non si carica nulla in più: contano come non riusciti, così l'operatore lo vede.
  for (const extra of withContent.slice(10)) errors.push(`${extra.name}: oltre il limite di 10 file`);
  for (const file of withContent.slice(0, 10)) {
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

  if (errors.length) console.error(`[crm] documenti non caricati per l'ordine ${order.id}: ${errors.join(' | ').slice(0, 400)}`);
  const target = new URL(`${crmPath}/customer/${customerId}`, resolveRequestOrigin(request));
  const back = safeCrmBackHref(String(form.get('back') || ''), crmPath);
  if (back) target.searchParams.set('back', back);
  const lingua = String(form.get('lingua') || '');
  if (/^[a-z]{2}$/.test(lingua)) target.searchParams.set('lingua', lingua);
  // ok:N = file caricati; err:N = file non riusciti (dopo i due punti, quanti invece sono stati caricati).
  target.searchParams.set('upload', errors.length ? `err:${errors.length}:${stored.length}` : `ok:${stored.length}`);
  target.hash = `ordine-${order.id}`;
  return NextResponse.redirect(target, 303);
}
