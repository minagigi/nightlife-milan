/**
 * Elenca i testi dei dati (nomi e prezzi delle serate, schede dei locali in più)
 * che i file per le IA mostrano e che mancano nella traduzione di una lingua.
 * Uso: npx tsx scripts/llms-data-strings.ts <file-di-uscita.json> [lingua]
 *  - senza lingua: tutti i testi;  con lingua: solo quelli non ancora in lib/llms/i18n/data/<lingua>.json
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { weeklyEvents } from '@/lib/eventsConfig';
import { OTHER_VENUES } from '@/lib/llms/otherVenues';

const out = process.argv[2] || 'llms-data-strings.json';
const l = process.argv[3];
const key = (s: string) => s.replace(/\s+/g, ' ').trim();
const set = new Set<string>();
const add = (s: string | null | undefined) => { if (s && /[a-z]/i.test(s)) set.add(key(s)); };
for (const w of weeklyEvents) { add(w.name); add(w.pricing.aperitif); add(w.pricing.club); add(w.pricing.tables); }
for (const o of OTHER_VENUES) {
  add(o.type); add(o.oneLine); add(o.musicStyle); add(o.openDays); add(o.openHours);
  add(o.priceEntry); add(o.priceTable); add(o.priceOther);
}
let list = [...set].sort();
if (l) {
  const file = path.join(process.cwd(), 'lib/llms/i18n/data', `${l}.json`);
  const have = existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as Record<string, string>) : {};
  list = list.filter((s) => !have[s]);
}
writeFileSync(out, JSON.stringify(list, null, 1));
console.log(`${list.length} testi${l ? ` da tradurre in ${l}` : ''} → ${out}`);
