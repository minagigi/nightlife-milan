// Ricerca del CRM: un solo modo di confrontare testo e telefoni per vendite, contatti e clienti.
// - minuscolo e accenti tolti ("José" = "jose", "Nicolò" = "nicolo");
// - la query è divisa in parole e TUTTE devono comparire, in qualsiasi ordine ("Rossi Mario" trova "Mario Rossi");
// - i telefoni si confrontano anche solo per cifre, con o senza prefisso 39 / 0039 / +39.

export type CrmSearchValue = string | number | null | undefined;

/** Testo confrontabile: minuscolo, senza segni diacritici, spazi compattati. */
export function normalizeSearchText(value: CrmSearchValue): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/** Parole della query, già normalizzate e senza doppioni. */
export function searchTokens(query: string): string[] {
  return [...new Set(normalizeSearchText(query).split(' ').filter(Boolean))];
}

function digitsOnly(value: CrmSearchValue): string {
  return value === null || value === undefined ? '' : String(value).replace(/\D/g, '');
}

/** Forme in cifre di un numero salvato: intero, senza 00 iniziale, senza prefisso italiano. */
export function phoneDigitVariants(value: CrmSearchValue): string[] {
  let digits = digitsOnly(value);
  if (!digits) return [];
  const out = new Set<string>([digits]);
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
    out.add(digits);
  }
  if (digits.startsWith('39') && digits.length >= 10) out.add(digits.slice(2));
  return [...out];
}

/** Forme in cifre della query telefonica: con e senza 00 / 0039 / 39 davanti. */
function queryDigitVariants(query: string): string[] {
  let digits = digitsOnly(query);
  const out = new Set<string>([digits]);
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
    out.add(digits);
  }
  if (digits.startsWith('39') && digits.length - 2 >= 6) out.add(digits.slice(2));
  return [...out].filter((d) => d.length >= 3);
}

/** La query sembra un numero di telefono (solo cifre e separatori, almeno 6 cifre). */
export function isPhoneLikeQuery(query: string): boolean {
  const trimmed = query.trim();
  return /^[\d\s+().\-/]+$/.test(trimmed) && digitsOnly(trimmed).length >= 6;
}

export type CrmSearchIndex = {
  text: string;
  phones: string[];
};

/** Prepara una volta i campi di un record; i telefoni vanno anche in `phones` per il confronto per cifre. */
export function buildSearchIndex(
  fields: CrmSearchValue[],
  phones: CrmSearchValue[] = [],
): CrmSearchIndex {
  return {
    text: normalizeSearchText([...fields, ...phones].filter((v) => v !== null && v !== undefined && v !== '').join(' ')),
    phones: [...new Set(phones.flatMap(phoneDigitVariants))].filter((d) => d.length >= 3),
  };
}

export type CrmSearchQuery = {
  raw: string;
  tokens: string[];
  phoneVariants: string[];
  phoneLike: boolean;
};

export function parseSearchQuery(query: string | null | undefined): CrmSearchQuery {
  const raw = (query || '').trim();
  const phoneLike = isPhoneLikeQuery(raw);
  return {
    raw,
    tokens: searchTokens(raw),
    phoneVariants: phoneLike ? queryDigitVariants(raw) : [],
    phoneLike,
  };
}

/** true se la query è vuota oppure se il record la soddisfa. */
export function matchesSearchIndex(index: CrmSearchIndex, query: CrmSearchQuery): boolean {
  if (!query.raw) return true;
  if (query.phoneLike && index.phones.length > 0) {
    const hit = query.phoneVariants.some((qv) => index.phones.some((pv) => pv.includes(qv)));
    if (hit) return true;
  }
  if (query.tokens.length === 0) return true;
  return query.tokens.every((token) => {
    if (index.text.includes(token)) return true;
    // Una parola di sole cifre (es. "333" di "333 123 4567") vale anche dentro i telefoni.
    if (/^\d{3,}$/.test(token)) return index.phones.some((pv) => pv.includes(token));
    return false;
  });
}

/** Scorciatoia per un controllo singolo. */
export function matchesSearch(
  query: string | CrmSearchQuery | null | undefined,
  fields: CrmSearchValue[],
  phones: CrmSearchValue[] = [],
): boolean {
  const parsed = typeof query === 'object' && query !== null ? query : parseSearchQuery(query);
  if (!parsed.raw) return true;
  return matchesSearchIndex(buildSearchIndex(fields, phones), parsed);
}
