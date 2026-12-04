import { buildLlmsTxt, llmsTextResponse } from '@/lib/llms/buildLlmsTxt';

// Rigenerato dai dati del sito: eventi, prezzi, Capodanno, guide e locali
// sono sempre quelli pubblicati. Vedi lib/llms/buildLlmsTxt.ts.
export const revalidate = 3600;

export async function GET(): Promise<Response> {
  const { text } = await buildLlmsTxt('index');
  return llmsTextResponse(text);
}
