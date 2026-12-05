import { buildLlmsByPath, llmsTextResponse } from '@/lib/llms/buildLlmsTxt';

// Un'unica route per tutti i file sotto /llms/ (due route [file] e [locale]/[file] allo stesso
// livello mandano Next in errore: «different slug names for the same dynamic path»).
// /llms/<lingua>.txt, /llms/<lingua>-full.txt e /llms/<lingua>/<argomento>[-N].txt, ogni file sotto i 100 KB.
export const revalidate = 86400;
export const dynamicParams = true;
export function generateStaticParams() { return []; }

export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }): Promise<Response> {
  const { path } = await params;
  if (!path?.length || path.length > 2) return new Response('Not found', { status: 404 });
  const res = await buildLlmsByPath(`/llms/${path.join('/')}`);
  if (!res) return new Response('Not found', { status: 404 });
  return llmsTextResponse(res.text);
}
