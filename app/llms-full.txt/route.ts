import { buildLlmsFull, llmsTextResponse } from '@/lib/llms/buildLlmsTxt';

// File completo inglese per le IA (sotto i 100 KB). Vedi lib/llms/buildLlmsTxt.ts.
export const revalidate = 86400;

export async function GET(): Promise<Response> {
  const { text } = await buildLlmsFull('en');
  return llmsTextResponse(text);
}
