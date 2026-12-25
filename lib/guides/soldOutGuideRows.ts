import { SITE_CONTACT } from '@/config/contact';
import { getWords35 } from '@/lib/capodanno/capodannoUi35';
import { capodannoEventPath } from '@/lib/capodanno/routes';
import { isSoldOutBadgeNye } from '@/lib/capodanno/soldOutPricesVisibleNye';
import { CAPODANNO_EVENTS } from '@/lib/capodannoEvents';

const HREFS_BY_LOCALE = new Map<string, ReadonlySet<string>>();

function soldOutHrefs(locale: string): ReadonlySet<string> {
  let hrefs = HREFS_BY_LOCALE.get(locale);
  if (!hrefs) {
    hrefs = new Set(
      CAPODANNO_EVENTS.filter((ev) => isSoldOutBadgeNye(ev.slug)).map((ev) => capodannoEventPath(ev.slug, locale)),
    );
    HREFS_BY_LOCALE.set(locale, hrefs);
  }
  return hrefs;
}

/**
 * Tabelle delle guide: le righe che portano a una serata esaurita vanno in fondo,
 * col badge al posto del «confermato» e WhatsApp al posto del prezzo online.
 */
export function markSoldOutGuideRows(html: string, locale: string): string {
  if (!html.includes('<tbody')) return html;
  const hrefs = soldOutHrefs(locale);
  const badge = getWords35(locale).soldOutNye2027Badge;
  return html.replace(/(<tbody[^>]*>)([\s\S]*?)(<\/tbody>)/g, (whole, open: string, body: string, close: string) => {
    const rows = body.match(/<tr[\s\S]*?<\/tr>/g);
    if (!rows) return whole;
    const available: string[] = [];
    const soldOut: string[] = [];
    for (const row of rows) {
      const linked = [...row.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
      if (linked.length === 0 || !linked.every((href) => hrefs.has(href))) {
        available.push(row);
        continue;
      }
      const cells = row.match(/<td[\s\S]*?<\/td>/g) || [];
      let marked = row.replace(/(<a\s[^>]*>)[\s\S]*?(<\/a>)/g, `$1${badge}$2`);
      const priceCell = cells.length >= 4 ? cells[cells.length - 2] : '';
      if (priceCell && !priceCell.includes('<a ')) {
        marked = marked.replace(
          priceCell,
          priceCell.replace(/^(<td[^>]*>)[\s\S]*(<\/td>)$/, `$1WhatsApp ${SITE_CONTACT.whatsapp.number}$2`),
        );
      }
      soldOut.push(marked);
    }
    if (soldOut.length === 0) return whole;
    return `${open}${[...available, ...soldOut].join('\n')}${close}`;
  });
}
