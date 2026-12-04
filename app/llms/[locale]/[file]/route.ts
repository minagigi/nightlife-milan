import { buildLlmsByPath, llmsTextResponse } from '@/lib/llms/buildLlmsTxt';

// /llms/<lingua>/<argomento>[-N].txt: dettagli per argomento, ogni file sotto i 100 KB.
export const revalidate = 3600;
export const dynamicParams = true;
export function generateStaticParams() { return []; }

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string; file: string }> }): Promise<Response> {
  const { locale, file } = await params;
  const res = await buildLlmsByPath(`/llms/${locale}/${file}`);
  if (!res) return new Response('Not found', { status: 404 });
  return llmsTextResponse(res.text);
}
