/**
 * Listini bottiglie e tavoli dei locali: unica fonte per /bottle-prices, FAQ e schede club.
 * Richiesta di Luigi del 22 dic 2026: «fai check corretto, per tutti i menu bottiglie dei locali ed aggiorna le pagine».
 *
 * Regole:
 * - si scrive solo ciò che sta in un documento del locale o nel listino ufficiale verificato, con la sua data;
 * - un listino di prima del 2024 non si pubblica (Just Me 2022, 55 Milano 2023, Fabrique 2023);
 * - i listini di una sola notte (TOM 31/12) restano nella pagina dell'evento;
 * - senza documento non si scrive nessuna cifra: il locale va in BOTTLE_LIST_ON_REQUEST_IDS.
 */

export type BottlePrice = number | readonly [min: number, max: number];

/** Bottiglie confrontate tra i club nella tabella «stessa bottiglia». */
export type CompareKey = 'smirnoff' | 'goose' | 'moet' | 'moetIce' | 'dom' | 'cristal' | 'armand' | 'dj1942' | 'claseAzul';

export type BottleRow = { name: string; size?: string; floor: BottlePrice; prive?: BottlePrice; compare?: CompareKey | readonly CompareKey[] };
export type TableRow = { name: string; price: BottlePrice; guests?: number; perPerson?: boolean };

export type VenueBottleList = {
  /** Id della scheda in venuesData; assente se il locale non ha una scheda sul sito. */
  venueId?: string;
  name: string;
  area: string;
  group: 'milan' | 'brianza';
  /** Data del listino: AAAA, AAAA-MM o AAAA-MM-GG (serata singola). */
  listDate?: string;
  note?: 'summer' | 'early15';
  tables: readonly TableRow[];
  bottles: readonly BottleRow[];
};

export const BOTTLE_LISTS_CHECKED = '2026-12-22';

const b = (name: string, floor: BottlePrice, extra: Omit<BottleRow, 'name' | 'floor'> = {}): BottleRow => ({ name, floor, ...extra });

export const VENUE_BOTTLE_LISTS: readonly VenueBottleList[] = [
  {
    venueId: 'v-theclub',
    name: 'The Club',
    area: 'Brera · Corso Garibaldi 97',
    group: 'milan',
    listDate: '2026-11',
    tables: [
      { name: 'Pista', price: 200, guests: 6 },
      { name: 'Console Gold', price: 220, guests: 6 },
      { name: 'Privé White', price: 600, guests: 12 },
    ],
    bottles: [
      b('Smirnoff', 200, { size: '0,70 L', compare: 'smirnoff' }),
      b('Moët & Chandon Brut', 250, { prive: 300, compare: 'moet' }),
      b('Grey Goose · Belvedere · Cîroc', 250, { prive: [300, 320], compare: 'goose' }),
      b('Tanqueray Ten · Hendrick’s', 250),
      b('Moët Ice', 300, { prive: 350, compare: 'moetIce' }),
      b('Gin Mare', 300),
      b('Don Julio Blanco', 300),
      b('Zacapa 23', 300),
      b('Talisker · Lagavulin · Oban', 300),
      b('Moët N.I.R.', 350, { prive: 400 }),
      b('Monkey 47', 350),
      b('Ruinart Blanc de Blancs', 400, { prive: 450 }),
      b('Don Julio Reposado', 400),
      b('Moët & Chandon', 500, { size: '1,5 L' }),
      b('Grey Goose · Belvedere', 500, { size: 'Magnum', prive: 600 }),
      b('Dom Pérignon Vintage', 600, { prive: 600, compare: 'dom' }),
      b('Moët Ice', 600, { size: '1,5 L' }),
      b('Cristal', 700, { prive: 700, compare: 'cristal' }),
      b('Armand de Brignac', 700, { prive: 700, compare: 'armand' }),
      b('Don Julio 1942', 800, { prive: 800, compare: 'dj1942' }),
      b('Clase Azul Reposado', 1000, { prive: 1000, compare: 'claseAzul' }),
      b('Vodka', 1100, { size: '3 L' }),
      b('Dom Pérignon', 1400, { size: '1,5 L' }),
      b('Vodka', 2200, { size: '6 L' }),
    ],
  },
  {
    venueId: 'v-mibmilano',
    name: 'MIB Milano',
    area: 'Piazza Affari · Via Gaetano Negri 10',
    group: 'milan',
    listDate: '2026-11',
    tables: [
      { name: 'Pista', price: [180, 200], guests: 6 },
      { name: 'Privé', price: [250, 300], guests: 5 },
    ],
    bottles: [
      b('Smirnoff', 250, { compare: 'smirnoff' }),
      b('Moët & Chandon Brut', 250, { prive: 300, compare: 'moet' }),
      b('Grey Goose · Belvedere · Cîroc', 300, { prive: 320, compare: 'goose' }),
      b('Moët Ice', 300, { compare: 'moetIce' }),
      b('Hendrick’s', 300),
      b('Don Julio Blanco', 300),
      b('Moët N.I.R.', 350),
      b('Gin Mare', 350),
      b('Dom Pérignon', 600, { compare: 'dom' }),
      b('Cristal', 700, { compare: 'cristal' }),
      b('Armand de Brignac', 700, { compare: 'armand' }),
      b('Don Julio 1942', 800, { compare: 'dj1942' }),
      b('Clase Azul Reposado', 1000, { compare: 'claseAzul' }),
    ],
  },
  {
    venueId: 'v-pineta',
    name: 'Pineta Milano',
    area: 'Via Messina 38',
    group: 'milan',
    listDate: '2024-12',
    tables: [
      { name: 'Pista', price: 250 },
      { name: 'Privé', price: [300, 1200] },
    ],
    bottles: [
      b('Veuve Clicquot Brut', 300),
      b('Veuve Clicquot Brut', 640, { size: '1,5 L' }),
      b('Veuve Clicquot Rosé', 360),
      b('Moët N.I.R.', 400),
      b('Vodka Cavalli', 300, { size: '0,70 L' }),
      b('Vodka Cavalli', 660, { size: '1,5 L' }),
      b('Tanqueray Ten · Gin Arte', 300, { size: '0,70 L' }),
      b('Monkey 47', 500, { size: '0,50 L' }),
      b('Johnnie Walker Black · Hennessy · Havana 7', 300, { size: '0,70 L' }),
      b('Oban 14', 560, { size: '0,70 L' }),
      b('Don Julio Blanco', 300, { size: '0,70 L' }),
      b('Don Julio Añejo', 400, { size: '0,70 L' }),
      b('Don Julio Reposado', 500, { size: '0,70 L' }),
      b('Casamigos Blanco', 500, { size: '0,70 L' }),
      b('Dom Pérignon', 650, { compare: 'dom' }),
      b('Dom Pérignon Luminous', 700),
      b('Dom Pérignon Rosé', 1250),
      b('Armand de Brignac', 800, { compare: 'armand' }),
      b('Krug', 900),
      b('Cristal', 1000, { compare: 'cristal' }),
      b('Don Julio 1942', 850, { size: '0,70 L', compare: 'dj1942' }),
      b('Clase Azul Reposado', 1000, { size: '0,70 L', compare: 'claseAzul' }),
      b('Dom Pérignon', 1500, { size: '1,5 L' }),
    ],
  },
  {
    venueId: 'v-aria',
    name: 'Aria Club Milano',
    area: 'San Siro · Piazzale dello Sport 14',
    group: 'milan',
    listDate: '2026-11',
    note: 'summer',
    tables: [
      { name: 'Pista', price: 200, guests: 6 },
      { name: 'Privé Aria', price: 500, guests: 10 },
      { name: 'Privé DJ', price: 600, guests: 10 },
    ],
    bottles: [
      b('Smirnoff', 200, { compare: 'smirnoff' }),
      b('Lamborghini Brut · Pampero · Tanqueray', 200),
      b('Moët & Chandon Brut', 250, { prive: 300, compare: 'moet' }),
      b('Nicolas Feuillatte', 250, { prive: 300 }),
      b('Grey Goose · Belvedere', 250, { prive: 300, compare: 'goose' }),
      b('Vodka Cavalli · Hendrick’s', 250, { prive: 300 }),
      b('Don Julio Blanco', 300),
      b('Dom Pérignon', 550, { prive: 600, compare: 'dom' }),
      b('Cristal', 650, { compare: 'cristal' }),
      b('Don Julio 1942', 750, { prive: 800, compare: 'dj1942' }),
      b('Armand de Brignac', 850, { compare: 'armand' }),
      b('Clase Azul Reposado', 900, { prive: 1000, compare: 'claseAzul' }),
    ],
  },
  {
    name: 'The Beach',
    area: 'Via Arcangelo Corelli 62',
    group: 'milan',
    listDate: '2026-11',
    tables: [
      { name: 'Garden', price: 200, guests: 5 },
      { name: 'Pista', price: 250, guests: 5 },
      { name: 'Privé', price: 300, guests: 5 },
    ],
    bottles: [
      b('Prosecco', 150),
      b('Ca’ del Bosco · Bellavista', [200, 270]),
      b('Skyy · Bulldog', 250),
      b('Moët & Chandon Brut', 300, { compare: 'moet' }),
      b('Grey Goose · Cîroc', 300, { compare: 'goose' }),
      b('Tanqueray Ten · Don Julio', 300),
      b('Moët Ice', 350, { compare: 'moetIce' }),
      b('Moët N.I.R. · Gin Mare', 400),
      b('Patrón Añejo', 550),
      b('Dom Pérignon', 650, { compare: 'dom' }),
      b('Armand de Brignac', 750, { compare: 'armand' }),
      b('Belvedere', 750, { size: '1,75 L' }),
      b('Clase Azul', 900, { compare: 'claseAzul' }),
      b('Don Julio 1942', 2200, { size: '1,75 L' }),
    ],
  },
  {
    name: 'Nomad Club',
    area: 'Via Varesina 184',
    group: 'milan',
    listDate: '2026-11',
    tables: [
      { name: 'Garden', price: 200, guests: 5 },
      { name: 'Pista', price: 250, guests: 5 },
      { name: 'Privé', price: [600, 3000], guests: 10 },
    ],
    bottles: [
      b('Veuve Clicquot', 300),
      b('Grey Goose', 300, { compare: 'goose' }),
      b('Bombay · Bacardi · Jack Daniel’s', 300),
      b('Patrón Silver', 350),
      b('Moët Ice', 400, { compare: 'moetIce' }),
      b('Moët N.I.R.', 400),
      b('Hendrick’s · Gin Mare · Monkey 47', 450),
      b('Ruinart Blanc de Blancs', 500),
      b('Grey Goose Altius', 700),
      b('Dom Pérignon', 800, { compare: 'dom' }),
      b('Cristal', 1000, { compare: 'cristal' }),
      b('Armand de Brignac', 1000, { compare: 'armand' }),
      b('Don Julio 1942', 1200, { compare: 'dj1942' }),
      b('Clase Azul', 1200, { compare: 'claseAzul' }),
    ],
  },
  {
    venueId: 'v-magazzini',
    name: 'Magazzini Generali',
    area: 'Via Pietrasanta 16',
    group: 'milan',
    listDate: '2025-09',
    tables: [],
    bottles: [
      b('Smirnoff', 250, { size: '0,70 L', compare: 'smirnoff' }),
      b('Bombay', 250, { size: '0,70 L' }),
      b('Grey Goose · Beluga · Au Vodka', 300, { size: '0,70 L', compare: 'goose' }),
      b('Tanqueray Ten', 300, { size: '0,70 L' }),
      b('Moët & Chandon Impérial', 300, { compare: 'moet' }),
      b('Moët Ice', 350, { compare: 'moetIce' }),
      b('Moët N.I.R.', 400),
      b('Patrón Silver', 300, { size: '0,70 L' }),
      b('Patrón Reposado', 350, { size: '0,70 L' }),
      b('Santa Teresa · Matusalem · Hennessy', 300, { size: '0,70 L' }),
      b('Gin Mare · Hendrick’s · Jack Daniel’s', 400, { size: '0,70 L' }),
      b('Grey Goose · Beluga · Au Vodka', 600, { size: '1,5 L' }),
      b('Dom Pérignon Vintage', 600, { compare: 'dom' }),
      b('Dom Pérignon Luminous', 700),
      b('Cristal', 800, { compare: 'cristal' }),
      b('Armand de Brignac', 1000, { compare: 'armand' }),
      b('Don Julio 1942', 1000, { size: '0,70 L', compare: 'dj1942' }),
      b('Clase Azul', 1000, { size: '0,70 L', compare: 'claseAzul' }),
      b('Dom Pérignon Vintage', 1500, { size: '1,5 L' }),
    ],
  },
  {
    venueId: 'v-11clubroom',
    name: '11 Clubroom',
    area: 'Via de Tocqueville 11',
    group: 'milan',
    listDate: '2024',
    tables: [],
    bottles: [
      b('Absolut · Tanqueray Ten · Havana 7', 250),
      b('Mumm Grand Cordon', 250),
      b('Don Julio Blanco · Don Julio Reposado', 250),
      b('Moët & Chandon Brut', 300, { compare: 'moet' }),
      b('Cîroc', 300, { size: '0,75 L' }),
      b('Hendrick’s · Jack Daniel’s', 300),
      b('Moët Ice', 350, { compare: 'moetIce' }),
      b('Moët Rosé', 350),
      b('Beluga · Gin Mare · Malfy Rosa · Zacapa 23', 350),
      b('Monkey 47', 350, { size: '0,50 L' }),
      b('Moët N.I.R.', 400),
      b('Dom Pérignon', 650, { compare: 'dom' }),
      b('Moët & Chandon', 650, { size: '1,5 L' }),
      b('Cristal', 700, { compare: 'cristal' }),
      b('Don Julio 1942', 700, { compare: 'dj1942' }),
      b('Armand de Brignac', 1000, { compare: 'armand' }),
      b('Clase Azul Reposado', 1000, { compare: 'claseAzul' }),
      b('Dom Pérignon Rosé', 1100),
      b('Dom Pérignon', 1500, { size: '1,5 L' }),
    ],
  },
  {
    venueId: 'v-justme',
    name: 'Just Me Milano',
    area: 'Torre Branca · Viale Camoens 2',
    group: 'milan',
    tables: [
      { name: 'Pista', price: 320 },
      { name: 'VIP', price: 640 },
      { name: 'Super VIP', price: [1280, 3200] },
      { name: 'DJ', price: 5000 },
    ],
    bottles: [],
  },
  {
    venueId: 'v-philipps',
    name: 'Philipp’s Milano',
    area: 'The Plein Hotel · Via Daniele Manin 21',
    group: 'milan',
    tables: [
      { name: 'Club', price: 350, guests: 5 },
      { name: 'Premium', price: 1500, guests: 10 },
      { name: 'VIP', price: 3000 },
      { name: 'Super VIP', price: 7000 },
    ],
    bottles: [],
  },
  {
    venueId: 'v-repvblic',
    name: 'REPVBLIC Milano',
    area: 'Piazza della Repubblica 12',
    group: 'milan',
    tables: [
      { name: 'Pista', price: 300, guests: 5 },
      { name: 'Privé', price: 600, guests: 10 },
    ],
    bottles: [],
  },
  {
    venueId: 'v-55milano',
    name: '55 Milano',
    area: 'Via Piero della Francesca 55',
    group: 'milan',
    tables: [
      { name: 'Pista', price: [200, 250] },
      { name: 'Privé', price: [500, 750] },
    ],
    bottles: [],
  },
  {
    name: 'Noir Club',
    area: 'Lissone (MB)',
    group: 'brianza',
    listDate: '2026-11',
    note: 'early15',
    tables: [{ name: 'Zone A–F', price: [30, 40], perPerson: true }],
    bottles: [
      b('Prosecco', 90),
      b('Bottega Gold', 110),
      b('Ca’ del Bosco Cuvée Prestige', 140),
      b('42 Below · Bombay · Havana', 180),
      b('Moët & Chandon Brut', 200),
      b('Grey Goose · Belvedere', 220),
      b('Gin Mare · Monkey 47 · Patrón', [220, 250]),
      b('Moët Ice · Moët N.I.R.', [230, 250]),
      b('Ruinart Blanc de Blancs', 300),
      b('Dom Pérignon', 500),
      b('Cristal · Krug', [600, 650]),
      b('Clase Azul', 800),
    ],
  },
  {
    name: 'Movie Club',
    area: 'Desio (MB)',
    group: 'brianza',
    listDate: '2026-11',
    tables: [{ name: 'Club', price: [25, 35], perPerson: true }],
    bottles: [
      b('Spumante', [80, 90]),
      b('Grey Goose · Au Vodka · Bombay', [180, 200]),
      b('G.H. Mumm', [180, 270]),
      b('Veuve Clicquot', [200, 220]),
      b('Patrón Silver', [220, 250]),
      b('Gin Mare · Monkey 47', [240, 270]),
      b('Moët Ice', [250, 280]),
      b('Dom Pérignon', [650, 720]),
      b('Armand de Brignac', [700, 990]),
      b('Clase Azul', 1200),
    ],
  },
  {
    name: 'Molto Club',
    area: 'Carate Brianza (MB)',
    group: 'brianza',
    listDate: '2026-11',
    note: 'early15',
    tables: [{ name: 'Garden · A–D', price: [30, 40], perPerson: true }],
    bottles: [
      b('Prosecco', 90),
      b('Bottega Gold', 110),
      b('42 Below · Bombay', 180),
      b('Moët & Chandon Brut', 200),
      b('Grey Goose · Belvedere', 220),
      b('Gin Mare · Monkey 47', [220, 250]),
      b('Ruinart Blanc de Blancs', 300),
      b('Dom Pérignon', 500),
      b('Clase Azul', 800),
    ],
  },
];

/** Nessun listino in nostro possesso: niente cifre, solo la richiesta al Concierge. */
export const BOTTLE_LIST_ON_REQUEST_IDS = ['v-voya', 'v-armani-prive', 'v-playclub', 'v-hollywood'] as const;

export const COMPARE_ROWS: ReadonlyArray<{ key: CompareKey; label: string }> = [
  { key: 'smirnoff', label: 'Smirnoff' },
  { key: 'goose', label: 'Grey Goose' },
  { key: 'moet', label: 'Moët & Chandon Brut' },
  { key: 'moetIce', label: 'Moët Ice' },
  { key: 'dom', label: 'Dom Pérignon' },
  { key: 'cristal', label: 'Cristal' },
  { key: 'armand', label: 'Armand de Brignac' },
  { key: 'dj1942', label: 'Don Julio 1942' },
  { key: 'claseAzul', label: 'Clase Azul Reposado' },
];

export function getVenueBottleList(venueId: string): VenueBottleList | undefined {
  return VENUE_BOTTLE_LISTS.find((v) => v.venueId === venueId);
}

/** Prezzo in pista della bottiglia confrontata, oppure undefined se non è in listino. */
export function comparePrice(list: VenueBottleList, key: CompareKey): BottlePrice | undefined {
  return list.bottles.find((r) => r.compare === key || (Array.isArray(r.compare) && r.compare.includes(key)))?.floor;
}

/** Club di Milano che entrano nella tabella di confronto (almeno una bottiglia confrontabile). */
export const COMPARE_LISTS = VENUE_BOTTLE_LISTS.filter((v) => v.bottles.some((r) => r.compare));

/** Listini di più di un anno: il prezzo si conferma prima di prenotare. */
export function isOlderThanAYear(listDate: string | undefined, today = BOTTLE_LISTS_CHECKED): boolean {
  if (!listDate) return false;
  const [y, m = '12'] = listDate.split('-');
  const [ty, tm] = today.split('-');
  return (Number(ty) - Number(y)) * 12 + Number(tm) - Number(m) > 12;
}

export function compareRange(key: CompareKey): [number, number] {
  const all = COMPARE_LISTS.map((l) => comparePrice(l, key))
    .filter((p): p is BottlePrice => p !== undefined)
    .flatMap((p) => (typeof p === 'number' ? [p] : [...p]));
  return [Math.min(...all), Math.max(...all)];
}

const digits = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/** «250 €» e «250–300 €»: stessa scrittura in tutte le lingue, come sui listini. */
export function formatBottlePrice(p: BottlePrice): string {
  if (typeof p === 'number') return `${digits(p)} €`;
  return p[0] === p[1] ? `${digits(p[0])} €` : `${digits(p[0])}–${digits(p[1])} €`;
}

/** Riempie {smirnoff}, {goose}, {moet}, {dom} e {table} coi valori dei listini. */
export function fillBottleFacts(text: string): string {
  const floorTables = VENUE_BOTTLE_LISTS.filter((v) => v.group === 'milan')
    .flatMap((v) => v.tables.filter((t) => t.name === 'Pista'))
    .map((t) => (typeof t.price === 'number' ? t.price : t.price[0]));
  const facts: Record<string, string> = {
    smirnoff: formatBottlePrice(compareRange('smirnoff')),
    goose: formatBottlePrice(compareRange('goose')),
    moet: formatBottlePrice(compareRange('moet')),
    dom: formatBottlePrice(compareRange('dom')),
    table: formatBottlePrice(Math.min(...floorTables)),
    tables: VENUE_BOTTLE_LISTS.filter((v) => v.group === 'milan')
      .flatMap((v) => {
        const t = v.tables.find((x) => x.name === 'Pista') ?? v.tables[0];
        return t ? [`${v.name} ${formatBottlePrice(t.price)}${t.guests ? ` (×${t.guests})` : ''}`] : [];
      })
      .join(', '),
  };
  return text.replace(/\{(\w+)\}/g, (m, k: string) => facts[k] ?? m);
}

/** Data del listino nella lingua della pagina. */
export function formatListDate(listDate: string, bcp47: string): string {
  const [y, m, d] = listDate.split('-').map(Number);
  if (!m) return String(y);
  return new Intl.DateTimeFormat(bcp47, { year: 'numeric', month: 'long', ...(d ? { day: 'numeric' as const } : {}), timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, d || 1)),
  );
}
