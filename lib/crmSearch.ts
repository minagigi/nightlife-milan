// Ricerca del CRM: un solo modo di confrontare testo e telefoni per vendite, contatti e clienti.
// - minuscolo e accenti tolti ("José" = "jose", "Nicolò" = "nicolo");
// - la query è divisa in parole e TUTTE devono comparire, in qualsiasi ordine ("Rossi Mario" trova "Mario Rossi");
// - i telefoni si confrontano anche solo per cifre, con o senza prefisso 39 / 0039 / +39;
// - una parola fatta di cifre e separatori ("333-12", "(333)", "+39") vale anche ripulita da + ( ) . - /.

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

/** Cifre di una parola fatta solo di cifre e separatori telefonici (+ ( ) . - /); null se contiene altro. */
function digitToken(token: string): string | null {
  if (!/^[\d+().\-/]+$/.test(token)) return null;
  const digits = digitsOnly(token);
  return digits || null;
}

/** La query comincia con un prefisso internazionale scritto per esteso (+ oppure 00). */
function hasInternationalMarker(query: string): boolean {
  return /^\s*(?:\+|00)/.test(query);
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

/**
 * Forme in cifre della query telefonica: con e senza 00 / 0039 / 39 davanti, e senza lo 0 iniziale
 * dei numeri scritti in forma nazionale ("07700 900123" trova +44 7700 900123).
 */
function queryDigitVariants(query: string): string[] {
  let digits = digitsOnly(query);
  const out = new Set<string>([digits]);
  const international = hasInternationalMarker(query);
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
    out.add(digits);
  } else if (digits.startsWith('0') && !international) {
    out.add(digits.slice(1));
  }
  // Con + o 00 scritti il 39 è di sicuro un prefisso: si toglie anche dalle query corte ("+39 333").
  if (digits.startsWith('39') && digits.length - 2 >= (international ? 3 : 6)) out.add(digits.slice(2));
  return [...out].filter((d) => d.length >= 3);
}

/**
 * La query sembra un numero di telefono: solo cifre e separatori, almeno 6 cifre
 * (ne bastano 5 se comincia con + o 00, come "+39 333").
 */
export function isPhoneLikeQuery(query: string): boolean {
  const trimmed = query.trim();
  if (!/^[\d\s+().\-/]+$/.test(trimmed)) return false;
  const count = digitsOnly(trimmed).length;
  return count >= 6 || (count >= 5 && hasInternationalMarker(trimmed));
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
    // Una parola di cifre (es. "333" di "333 123 4567", "333-12", "(333)") vale anche dentro i telefoni,
    // ripulita dai separatori e, se scritta in forma nazionale, senza lo 0 iniziale.
    const digits = digitToken(token);
    if (!digits) return false;
    // Il solo prefisso italiano ("+39", "0039") è soddisfatto da qualunque record con un telefono.
    if ((token === '+39' || token === '0039') && index.phones.length > 0) return true;
    const forms = [digits];
    if (digits.startsWith('0') && !digits.startsWith('00')) forms.push(digits.slice(1));
    return forms.some((form) => form.length >= 3 && index.phones.some((pv) => pv.includes(form)));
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

/** Dati minimi di un cliente per la ricerca (la forma di `Customer360`, senza importarne il modulo). */
export type CrmCustomerSearchSource = {
  fullName: string;
  emails: string[];
  phones: string[];
  profile: { fullName?: string; tags?: string[]; followUpReason?: string } | null;
  orders: Array<{
    id: string;
    operational?: { eventName?: string } | null;
    items: Array<{ venueName: string; title: string }>;
  }>;
  carts: Array<{ itemSummary: string }>;
};

/**
 * Campi su cui si cerca un cliente: nome, email, etichette, motivo del ricontatto, ordini (codice, evento,
 * locale, titolo) e carrelli; i telefoni a parte per il confronto per cifre. Un solo elenco per
 * «Clienti trovati» nella lista ordini e per la sezione Clienti.
 */
export function customerSearchFields(c: CrmCustomerSearchSource): { fields: CrmSearchValue[]; phones: string[] } {
  return {
    fields: [
      c.fullName,
      c.profile?.fullName,
      ...c.emails,
      ...(c.profile?.tags || []),
      c.profile?.followUpReason,
      ...c.orders.map(
        (o) => `${o.id} ${o.operational?.eventName || ''} ${o.items.map((i) => `${i.venueName} ${i.title}`).join(' ')}`,
      ),
      ...c.carts.map((cart) => cart.itemSummary),
    ],
    phones: c.phones,
  };
}

/** Indice di ricerca pronto per un cliente. */
export function customerSearchIndex(c: CrmCustomerSearchSource): CrmSearchIndex {
  const { fields, phones } = customerSearchFields(c);
  return buildSearchIndex(fields, phones);
}
