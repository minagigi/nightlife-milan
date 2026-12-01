import { hasCrmCookieSession } from '@/lib/crmApiAuth';
import { readDocumentMeta, verifyDocumentToken } from '@/lib/crmDocuments';
import { readCrmBlobBinary } from '@/lib/single-pass/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const PRIVATE_HEADERS = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "sandbox; default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'",
  'Referrer-Policy': 'no-referrer',
};

/** Documento del cliente: link firmato (cliente) oppure sessione CRM (operatore). */
export async function GET(request: Request, { params }: { params: Promise<{ docId: string }> }) {
  const { docId } = await params;
  const url = new URL(request.url);
  const token = url.searchParams.get('token') || '';
  const meta = await readDocumentMeta(docId);
  const authorized = meta && (verifyDocumentToken(docId, token) || (await hasCrmCookieSession()));
  if (!meta || !authorized) {
    return new Response('Documento non disponibile o link scaduto.', { status: 404, headers: PRIVATE_HEADERS });
  }
  const bytes = await readCrmBlobBinary(meta.blobPathname);
  if (!bytes) return new Response('Documento non disponibile.', { status: 404, headers: PRIVATE_HEADERS });
  const disposition = url.searchParams.get('download') === '1' ? 'attachment' : 'inline';
  return new Response(new Uint8Array(bytes), {
    status: 200,
    headers: {
      ...PRIVATE_HEADERS,
      'Content-Type': meta.contentType,
      'Content-Length': String(bytes.length),
      'Content-Disposition': `${disposition}; filename="${meta.filename}"`,
    },
  });
}
