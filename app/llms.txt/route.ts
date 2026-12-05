import { buildLlmsMain, llmsTextResponse } from '@/lib/llms/buildLlmsTxt';

// File principale inglese per le IA, rigenerato dai dati del sito.
// Le altre lingue: /llms/<lingua>.txt. Vedi lib/llms/buildLlmsTxt.ts.
export const revalidate = 86400;

export async function GET(): Promise<Response> {
  const { text } = await buildLlmsMain('en');
  return llmsTextResponse(text);
}
