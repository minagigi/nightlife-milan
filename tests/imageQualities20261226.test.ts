import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

// Una qualità fuori elenco fa rispondere 400 a /_next/image: la foto sparisce solo online.
const root = process.cwd();
const config = readdirSync(root).find((name) => /^next\.config\./.test(name))!;
const allowed = new Set(
  readFileSync(join(root, config), 'utf8').match(/qualities:\s*\[([^\]]+)\]/)![1].split(',').map(Number),
);

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(dir, entry.name)) : entry.name.endsWith('.tsx') ? [join(dir, entry.name)] : [],
  );
}

test('ogni quality di next/image è tra quelle ammesse', () => {
  const wrong = ['app', 'components'].flatMap((dir) =>
    files(join(root, dir)).flatMap((file) =>
      [...readFileSync(file, 'utf8').matchAll(/\bquality=\{(\d+)\}/g)]
        .filter((match) => !allowed.has(Number(match[1])))
        .map((match) => `${file}: ${match[1]}`),
    ),
  );
  assert.deepEqual(wrong, []);
});
