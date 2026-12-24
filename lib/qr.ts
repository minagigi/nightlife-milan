/**
 * QR degli ingressi: versione 4, correzione M (fino a 62 caratteri), la stessa taglia per ogni biglietto.
 * ponytail: una sola versione, basta all'indirizzo della porta (53 caratteri); testi più lunghi danno errore.
 */
const SIZE = 33;
const DATA = 64;
const BLOCKS = 2;
const EC = 18;

export const DOOR_URL = 'https://nightlifemilan.com/it/ingressi?c=';

const EXP: number[] = [];
const LOG: number[] = [];
for (let i = 0, x = 1; i < 255; i++) {
  EXP[i] = x;
  LOG[x] = i;
  x = x & 128 ? (x << 1) ^ 0x11d : x << 1;
}
const mul = (a: number, b: number) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);

function errorCodes(data: number[]): number[] {
  let gen = [1];
  for (let i = 0; i < EC; i++) {
    const next = [...gen, 0];
    gen.forEach((c, j) => { next[j + 1] ^= mul(c, EXP[i]); });
    gen = next;
  }
  const rest = [...data, ...Array<number>(EC).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const lead = rest[i];
    if (lead) gen.forEach((c, j) => { rest[i + j] ^= mul(c, lead); });
  }
  return rest.slice(data.length);
}

const MASKS: ((r: number, c: number) => boolean)[] = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (_r, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
];

function penalty(m: boolean[][]): number {
  let score = 0;
  const lines = [...m, ...m.map((_, c) => m.map((row) => row[c]))];
  for (const line of lines) {
    let run = 1;
    for (let i = 1; i <= SIZE; i++) {
      if (i < SIZE && line[i] === line[i - 1]) run++;
      else {
        if (run >= 5) score += run - 2;
        run = 1;
      }
    }
    const text = line.map(Number).join('');
    for (let i = 0; i + 11 <= SIZE; i++) if (['10111010000', '00001011101'].includes(text.slice(i, i + 11))) score += 40;
  }
  for (let r = 1; r < SIZE; r++) for (let c = 1; c < SIZE; c++) if (m[r][c] === m[r - 1][c] && m[r][c] === m[r][c - 1] && m[r][c] === m[r - 1][c - 1]) score += 3;
  const dark = m.flat().filter(Boolean).length / (SIZE * SIZE);
  return score + Math.floor(Math.abs(dark * 100 - 50) / 5) * 10;
}

/** Matrice dei moduli: true = nero. */
export function qrMatrix(text: string): boolean[][] {
  const bytes = [...new TextEncoder().encode(text)];
  if (bytes.length > DATA - 2) throw new Error('QR_TROPPO_LUNGO');
  // Modo byte (0100), lunghezza a 8 bit, dati, fine: tutto slittato di mezzo byte.
  const nibbles = [4, bytes.length >> 4, bytes.length & 15, ...bytes.flatMap((b) => [b >> 4, b & 15]), 0];
  const data: number[] = [];
  for (let i = 0; i < nibbles.length; i += 2) data.push((nibbles[i] << 4) | nibbles[i + 1]);
  for (let i = 0; data.length < DATA; i++) data.push(i % 2 ? 0x11 : 0xec);
  const size = DATA / BLOCKS;
  const blocks = Array.from({ length: BLOCKS }, (_, b) => data.slice(b * size, (b + 1) * size));
  const ecs = blocks.map(errorCodes);
  const stream: number[] = [];
  for (let i = 0; i < size; i++) blocks.forEach((b) => stream.push(b[i]));
  for (let i = 0; i < EC; i++) ecs.forEach((b) => stream.push(b[i]));

  const grid: (boolean | null)[][] = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  const square = (r0: number, c0: number, half: number, dark: (d: number) => boolean) => {
    for (let r = -half; r <= half; r++) for (let c = -half; c <= half; c++) if (grid[r0 + r]?.[c0 + c] !== undefined) grid[r0 + r][c0 + c] = dark(Math.max(Math.abs(r), Math.abs(c)));
  };
  for (const [r, c] of [[3, 3], [3, SIZE - 4], [SIZE - 4, 3]]) square(r, c, 4, (d) => d !== 2 && d !== 4);
  square(26, 26, 2, (d) => d !== 1);
  for (let i = 8; i < SIZE - 8; i++) grid[6][i] = grid[i][6] = i % 2 === 0;
  const format = (mask: number) => {
    let rem = mask;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
    const bits = ((mask << 10) | rem) ^ 0x5412;
    const bit = (i: number) => ((bits >> i) & 1) === 1;
    for (let i = 0; i <= 5; i++) grid[i][8] = bit(i);
    grid[7][8] = bit(6);
    grid[8][8] = bit(7);
    grid[8][7] = bit(8);
    for (let i = 9; i < 15; i++) grid[8][14 - i] = bit(i);
    for (let i = 0; i < 8; i++) grid[8][SIZE - 1 - i] = bit(i);
    for (let i = 8; i < 15; i++) grid[SIZE - 15 + i][8] = bit(i);
    grid[SIZE - 8][8] = true;
  };
  format(0);
  const cells: [number, number][] = [];
  for (let right = SIZE - 1, up = true; right >= 1; right -= 2, up = !up) {
    if (right === 6) right = 5;
    for (let i = 0; i < SIZE; i++) for (const c of [right, right - 1]) {
      const r = up ? SIZE - 1 - i : i;
      if (grid[r][c] === null) cells.push([r, c]);
    }
  }
  let best: boolean[][] = [];
  let low = Infinity;
  MASKS.forEach((mask, n) => {
    format(n);
    cells.forEach(([r, c], i) => { grid[r][c] = (((stream[i >> 3] || 0) >> (7 - (i & 7))) & 1) === 1 !== mask(r, c); });
    const score = penalty(grid as boolean[][]);
    if (score < low) {
      low = score;
      best = grid.map((row) => row.map(Boolean));
    }
  });
  return best;
}

/** Tracciato SVG del QR in un riquadro di `QR_BOX` unità, bordo bianco compreso. */
export const QR_BOX = SIZE + 8;
export function qrPath(text: string): string {
  return qrMatrix(text).flatMap((row, r) => row.flatMap((dark, c) => (dark ? [`M${c + 4} ${r + 4}h1v1h-1z`] : []))).join('');
}
