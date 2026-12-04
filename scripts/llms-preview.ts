/**
 * Anteprima locale di tutti i file per le IA (35 lingue, principale, completo, argomenti).
 * Uso: npx tsx scripts/llms-preview.ts <cartella-di-uscita> [lingue separate da virgola]
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { buildLlmsByPath, llmsAllPaths, LLMS_MAX_BYTES } from '@/lib/llms/buildLlmsTxt';

(async () => {
  const outDir = process.argv[2] || '.llms-preview';
  const only = process.argv[3] ? new Set(process.argv[3].split(',')) : null;
  let max = 0; let n = 0; let total = 0;
  for (const p of await llmsAllPaths()) {
    const l = p === '/llms.txt' || p === '/llms-full.txt' ? 'en' : p.split('/')[2].slice(0, 2);
    if (only && !only.has(l)) continue;
    const r = await buildLlmsByPath(p);
    if (!r) { console.error(`MANCA ${p}`); process.exitCode = 1; continue; }
    const file = path.join(outDir, p.replace(/^\//, ''));
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, r.text);
    n++; total += r.bytes; max = Math.max(max, r.bytes);
    if (r.bytes > LLMS_MAX_BYTES || r.errors.length) { console.error(`${p}: ${r.bytes} byte, errori ${r.errors.join('; ')}`); process.exitCode = 1; }
  }
  console.log(`${n} file · ${Math.round(total / 1024)} KB in tutto · il più grande ${max} byte`);
})();
