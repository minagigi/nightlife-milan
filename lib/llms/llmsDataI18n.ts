/**
 * Traduzioni dei testi che arrivano dai dati (nomi delle serate, prezzi delle serate,
 * schede dei locali in più) per i file per le IA. Un file JSON per lingua in
 * lib/llms/i18n/data/<lingua>.json: { "testo inglese": "traduzione" }.
 * Un testo senza traduzione resta in inglese (scripts/llms-data-strings.ts elenca quelli da tradurre).
 */
const cache = new Map<string, Record<string, string>>();

export async function loadLlmsDataDict(l: string): Promise<void> {
  if (l === 'en' || cache.has(l)) return;
  try {
    const mod = (await import(`./i18n/data/${l}.json`)) as { default?: Record<string, string> } & Record<string, string>;
    cache.set(l, (mod.default ?? mod) as Record<string, string>);
  } catch {
    cache.set(l, {});
  }
}

const key = (s: string) => s.replace(/\s+/g, ' ').trim();

/** Testo dei dati nella lingua l (deve essere stato chiamato loadLlmsDataDict(l)). */
export function td(l: string, s: string | null | undefined): string {
  if (!s) return '';
  if (l === 'en') return s;
  return cache.get(l)?.[key(s)] ?? s;
}

export function hasTd(l: string, s: string | null | undefined): boolean {
  if (!s || l === 'en') return true;
  return Boolean(cache.get(l)?.[key(s)]);
}
