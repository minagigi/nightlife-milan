/** Pagine del CRM che si aprono senza ricarica. Export, accesso e uscita restano richieste normali. */
const CRM_PAGE = /^((?:\/[a-z]{2}(?:-[a-z]{2})?)?\/crm)(?:\/(?:clienti|ingressi|moduli|credentials|single-pass|customer\/[^/]+|contact\/[^/]+))?\/?$/i;

/**
 * Indirizzo da aprire con la navigazione veloce, oppure null se il browser deve fare da solo: altro sito,
 * altra lingua, pagina fuori elenco, stessa pagina con la sola ancora diversa.
 */
export function softCrmHref(target: string, current: string): string | null {
  let to: URL;
  let from: URL;
  try {
    to = new URL(target, current);
    from = new URL(current);
  } catch {
    return null;
  }
  if (to.origin !== from.origin) return null;
  const toBase = CRM_PAGE.exec(to.pathname)?.[1];
  const fromBase = CRM_PAGE.exec(from.pathname)?.[1];
  if (!toBase || toBase !== fromBase) return null;
  if (to.hash && to.pathname === from.pathname && to.search === from.search) return null;
  return `${to.pathname}${to.search}${to.hash}`;
}
