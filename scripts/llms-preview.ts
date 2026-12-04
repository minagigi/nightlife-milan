/**
 * Anteprima locale di /llms.txt e /llms-full.txt, generati dai dati del sito.
 * Uso: npx tsx scripts/llms-preview.ts <cartella-di-uscita>
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { buildLlmsTxt } from '@/lib/llms/buildLlmsTxt';

(async () => {
  const outDir = process.argv[2] || '.llms-preview';
  mkdirSync(outDir, { recursive: true });
  for (const variant of ['index', 'full'] as const) {
    const r = await buildLlmsTxt(variant);
    const file = path.join(outDir, variant === 'index' ? 'llms.txt' : 'llms-full.txt');
    writeFileSync(file, r.text);
    console.log(`${file}: ${Buffer.byteLength(r.text)} byte · ${JSON.stringify(r.counts)} · frasi tolte ${r.skippedOutdated} · titoli scartati ${r.droppedLines} · errori ${r.errors.length}`);
    if (r.errors.length || r.droppedLines) process.exitCode = 1;
  }
})();
