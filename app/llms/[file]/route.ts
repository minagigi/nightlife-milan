import { buildLlmsByPath, llmsTextResponse } from '@/lib/llms/buildLlmsTxt';

// /llms/<lingua>.txt e /llms/<lingua>-full.txt, generati alla prima visita e tenuti un'ora.
export const revalidate = 3600;
export const dynamicParams = true;
export function generateStaticParams() { return []; }

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }): Promise<Response> {
  const { file } = await params;
  const res = await buildLlmsByPath(`/llms/${file}`);
  if (!res) return new Response('Not found', { status: 404 });
  return llmsTextResponse(res.text);
}
