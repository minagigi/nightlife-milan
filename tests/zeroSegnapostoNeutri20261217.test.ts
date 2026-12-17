import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

/**
 * 17 dic 2026, segnalazione utente su /it/rooftop-terrazze-panoramiche-milano: «immagine sbagliata».
 * I file /images/neutri/* sono sfondi marroni vuoti (segnaposto del 6 dic 2026). Nessuna pagina deve mostrarli.
 * Unica eccezione: le 4 serate Bergamo senza locandina del giorno né foto reale approvata (in attesa di Flow).
 */
const REPO = path.resolve(__dirname, '..');
const IN_SOSPESO = new Set([
  '/images/neutri/attesa/weekly-posters-tiky-klub-bergamo-wednesday.webp',
  '/images/neutri/attesa/weekly-posters-tiky-klub-bergamo-friday.webp',
  '/images/neutri/attesa/weekly-posters-zero-club-bergamo-wednesday.webp',
  '/images/neutri/attesa/weekly-posters-zero-club-bergamo-saturday.webp',
]);

function walk(dir: string, out: string[] = []): string[] {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(ts|tsx)$/.test(e.name)) out.push(p);
  }
  return out;
}

test('nessun segnaposto /images/neutri/ nei sorgenti, salvo i 4 in sospeso', () => {
  const offenders: string[] = [];
  for (const dir of ['app', 'components', 'lib']) {
    for (const f of walk(path.join(REPO, dir))) {
      const src = fs.readFileSync(f, 'utf8');
      for (const m of src.matchAll(/\/images\/neutri\/[\w\-./]+?\.webp/g)) {
        if (!IN_SOSPESO.has(m[0])) offenders.push(`${path.relative(REPO, f)}: ${m[0]}`);
      }
    }
  }
  assert.deepEqual(offenders, []);
});
