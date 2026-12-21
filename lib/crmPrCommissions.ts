// Commissioni PR di Nightlife Milan sulle vendite fatte per i locali partner (16 dic 2026).
// Esempio: tavolo da 1.000 € al Super G → il locale ci riconosce il 15% = 150 € come commissione PR.
// Dato RISERVATO: vive solo nel CRM (file privato crm/v1/pr-commissions/state.json), mai nell'ordine,
// mai nelle rotte pubbliche, nelle email o nei messaggi ai clienti.
// Modulo puro: nessuna lettura o scrittura.
import { orderEventDate } from '@/lib/crmFulfillment';
import { canonicalVenueForOrderWithoutItems, canonicalVenuesForItems } from '@/lib/crmVenueCanonical';
import { allocateOrderVenuePayoutItems, netCollectedOrderCents, resolveOrderVenuePayout } from '@/lib/crmVenuePayout';
import type { SinglePassOrder } from '@/lib/single-pass/types';

export type PrPartnerId = 'axel' | 'conti' | 'superg' | 'sammy' | 'voya';

export type PrPartnerSpec = { id: PrPartnerId; label: string; ratePct: number; hint: string };

/** Percentuali decise da Luigi il 16 dic 2026. */
export const PR_PARTNERS: readonly PrPartnerSpec[] = [
  { id: 'axel', label: 'Locali di Axel', ratePct: 20, hint: 'Pineta, Just Me, Repvblic, Carlsberg, Il Marchese, Bobino…' },
  { id: 'conti', label: 'Locali di Conti', ratePct: 20, hint: 'The Club, MIB, The Beach, Nomad, Noir, Movie, Molto, Zangola' },
  { id: 'superg', label: 'Super G (4 località)', ratePct: 15, hint: 'Cortina, Cervinia, Courmayeur, Campiglio' },
  { id: 'sammy', label: 'Locali con Sammy', ratePct: 20, hint: "Philipp's / Plein" },
  { id: 'voya', label: 'Voya Rooftop', ratePct: 10, hint: 'Voya' },
];

export const PR_PARTNER_BY_ID: Record<PrPartnerId, PrPartnerSpec> = Object.fromEntries(
  PR_PARTNERS.map((p) => [p.id, p]),
) as Record<PrPartnerId, PrPartnerSpec>;

export function isPrPartnerId(v: unknown): v is PrPartnerId {
  return typeof v === 'string' && v in PR_PARTNER_BY_ID;
}

/** Scelta salvata per un locale o un ordine: un referente oppure «nessuna commissione». */
export type PrPartnerChoice = PrPartnerId | 'none';

export type PrOrderCommissionOverride = {
  /** Referente scelto a mano per questo ordine (vince sul locale). */
  partnerId?: PrPartnerChoice;
  /** Percentuale scelta a mano (0-100). */
  ratePct?: number | null;
  /** Base di calcolo scritta a mano, centesimi EUR (es. conto del tavolo pagato al locale). */
  baseCents?: number | null;
  collected?: boolean;
  collectedAt?: string | null;
  /** Spesa effettiva dallo scontrino finale del locale (prepagato compreso), centesimi EUR. */
  actualSpendCents?: number | null;
  /** Riferimento dello scontrino (n. documento, tavolo, data). */
  spendNote?: string;
  /** Quanto il locale ci ha già versato per questa commissione, centesimi EUR. */
  receivedCents?: number | null;
  note?: string;
  updatedAt: string;
};

export type PrCommissionState = {
  version: 1;
  /** Referente per locale (chiave canonica del locale), scelto dall'operatore. */
  venuePartners: Record<string, PrPartnerChoice>;
  orders: Record<string, PrOrderCommissionOverride>;
  updatedAt: string | null;
};

export function emptyPrCommissionState(): PrCommissionState {
  return { version: 1, venuePartners: {}, orders: {}, updatedAt: null };
}

/** Accetta solo dati validi da un file letto (mai fidarsi del contenuto). */
export function normalizePrCommissionState(raw: unknown): PrCommissionState {
  const base = emptyPrCommissionState();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<PrCommissionState>;
  if (r.venuePartners && typeof r.venuePartners === 'object') {
    for (const [k, v] of Object.entries(r.venuePartners)) {
      if (v === 'none' || isPrPartnerId(v)) base.venuePartners[k] = v;
    }
  }
  if (r.orders && typeof r.orders === 'object') {
    for (const [k, v] of Object.entries(r.orders)) {
      if (v && typeof v === 'object') base.orders[k] = v as PrOrderCommissionOverride;
    }
  }
  base.updatedAt = typeof r.updatedAt === 'string' ? r.updatedAt : null;
  return base;
}

// ---------- Referente predefinito per locale ----------

const DEFAULT_PARTNER_BY_VENUE_KEY: Record<string, PrPartnerId> = {
  'super-g-cortina': 'superg',
  'super-g-cervinia': 'superg',
  'super-g-courmayeur': 'superg',
  'super-g-campiglio': 'superg',
  'zangola-club': 'conti',
  'zangola-campiglio': 'conti',
  'the-club': 'conti',
  'mib-milano': 'conti',
  'the-beach': 'conti',
  'noir-lissone': 'conti',
  'the-box-courmayeur': 'conti',
  'aprica-world-winter-week': 'conti',
  'chiesa-baita-campanacci': 'conti',
  'philipps-milano': 'sammy',
  'vita-prive-brescia': 'sammy',
  'capogiro-bergamo': 'sammy',
  bobadilla: 'sammy',
  'bolgia-bergamo': 'sammy',
  'number-one-brescia': 'sammy',
  voya: 'voya',
  'voya-christmas': 'voya',
  pineta: 'axel',
  '55-milano': 'axel',
  justme: 'axel',
  'justme-garda': 'axel',
  'justme-orthodox': 'axel',
  'justme-thanksgiving': 'axel',
  'justme-partenopea': 'axel',
  repvblic: 'axel',
  gate: 'axel',
  bischeri: 'axel',
  'magazzini-generali': 'axel',
  pelledoca: 'axel',
  'tocqueville-13': 'axel',
  // 16 dic 2026, Luigi: «Carlsberg, marchese, bobino 20% axel».
  'carlsberg-ol': 'axel',
  'il-marchese': 'axel',
  'il-marchese-milano': 'axel',
  bobino: 'axel',
  // Farinami Garden: prenotazioni passate ad Axel e Lele (27 nov 2026), stessa quota dei locali di Axel.
  'farinami-garden': 'axel',
};

// Locali scritti a mano negli ordini concierge (la chiave è "nome-…" quando il locale non ha una regola canonica).
const DEFAULT_PARTNER_RULES: readonly { partner: PrPartnerId; match: RegExp }[] = [
  { partner: 'superg', match: /super\s*-?g\b|faloria|meraviglioso/ },
  { partner: 'voya', match: /\bvoya\b/ },
  {
    partner: 'sammy',
    match:
      /philipp|plein|grand\s*gala|vita\s*priv|vita\s*mood|capogiro|bobadilla|\bsetai\b|\bbolgia\b|number\s*one|hype\s*club|qi\s*clubbing|tiky\s*klub|zero\s*club/,
  },
  {
    partner: 'conti',
    match:
      /zangola|\bthe\s*club\b|\bmib\b|the\s*beach|\bnomad\b|\bnoir\b|movie\s*club|molto\s*club|\bthe\s*box\b|world\s*winter\s*week|\baprica\b|campanacci|valmalenco/,
  },
  {
    partner: 'axel',
    match: /\bpineta\b|just\s*-?me|rep[uv]blic|\b55\b|tocqueville|\baria\b|\bgate\b|perreo|bischeri|magazzini|pelledoca|\btom\b|fabbrica|hollywood|11\s*club|carlsberg|\bmarchese\b|bobino/,
  },
];

function fold(text: string | null | undefined): string {
  return (text || '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/** Referente predefinito di un locale, dalle regole fisse; null se il locale non ha accordo noto. */
export function defaultPartnerForVenue(venueKey: string, venueName: string, extraText = ''): PrPartnerId | null {
  const byKey = DEFAULT_PARTNER_BY_VENUE_KEY[venueKey];
  if (byKey) return byKey;
  const text = `${fold(venueKey.replace(/-/g, ' '))} ${fold(venueName)} ${fold(extraText)}`;
  const rule = DEFAULT_PARTNER_RULES.find((r) => r.match.test(text));
  return rule ? rule.partner : null;
}

const EXCLUDED_DIRECT_PR_CAPODANNO_VENUE_KEYS: ReadonlySet<string> = new Set([
  'tom-milano',
  'bormio-orchidee',
  'il-gattopardo',
  'terrazza-duomo-21',
  'justme-thanksgiving',
  'justme-partenopea',
]);

/**
 * True se per il Capodanno 31/12 il locale ha accordo di commissione PR diretto ed è vendibile subito
 * da Luis e dal Bot WhatsApp (esclusi TOM 31/12, Bormio Orchidee e i locali rimossi/vietati).
 */
export function isDirectPrSaleCapodannoVenue(venueKey: string, venueName = '', eventSlug = ''): boolean {
  if (!venueKey || EXCLUDED_DIRECT_PR_CAPODANNO_VENUE_KEYS.has(venueKey)) return false;
  if (eventSlug === 'capodanno-tom-the-ordinary-market-milano' || eventSlug === 'capodanno-bormio-residence-le-orchidee') {
    return false;
  }
  return defaultPartnerForVenue(venueKey, venueName, eventSlug) !== null;
}

// ---------- Calcolo per ordine ----------

export type PrPartnerSource = 'ordine' | 'locale' | 'predefinito' | 'nessuno';

export type PrCommissionRow = {
  orderId: string;
  paidAt: string | null;
  eventDate: string | null;
  customerName: string;
  itemTitles: string[];
  venueKey: string;
  venueName: string;
  partnerId: PrPartnerId | null;
  partnerSource: PrPartnerSource;
  ratePct: number;
  rateIsCustom: boolean;
  /** Base su cui si calcola la commissione, centesimi EUR. */
  baseCents: number;
  baseIsCustom: boolean;
  /** Valore che il locale incassa da noi (quota locale dell'ordine), centesimi EUR. */
  venueShareCents: number;
  /** Commissione reale: sullo scontrino finale se c'è, altrimenti sul prepagato. */
  commissionCents: number;
  /** Commissione provvisoria, calcolata solo sul prepagato (starting budget). */
  provisionalCommissionCents: number;
  /** Spesa effettiva dallo scontrino finale, null finché non c'è. */
  actualSpendCents: number | null;
  /** Spesa oltre il prepagato. */
  extraSpendCents: number;
  /** Commissione in più sulla spesa extra. */
  extraCommissionCents: number;
  spendNote: string;
  /** Referente noto ma base a 0 (es. solo prenotazione: il conto si paga al locale). */
  needsBase: boolean;
  collected: boolean;
  collectedAt: string | null;
  /** Già versato da locale/referente. */
  receivedCents: number;
  /** Ancora da farci versare. */
  toCollectCents: number;
  note: string;
};

/** Locale principale dell'ordine: quello con la quota più alta, altrimenti la prima riga. */
export function primaryVenueOfOrder(order: SinglePassOrder): { key: string; name: string } {
  const alloc = allocateOrderVenuePayoutItems(order);
  if (alloc.length) {
    const byKey = new Map<string, { key: string; name: string; cents: number }>();
    for (const a of alloc) {
      const prev = byKey.get(a.venueKey) || { key: a.venueKey, name: a.venueName, cents: 0 };
      prev.cents += a.amountCents;
      byKey.set(a.venueKey, prev);
    }
    const best = [...byKey.values()].sort((a, b) => b.cents - a.cents)[0];
    return { key: best.key, name: best.name };
  }
  if (order.items.length) {
    const v = canonicalVenuesForItems(order.items, order.operational)[0];
    return { key: v.key, name: v.name };
  }
  return canonicalVenueForOrderWithoutItems(order.operational);
}

/** Venduto su Xceed o pagato al locale: il locale incassa tutto e ci riconosce la commissione sul prezzo pagato. */
function isSoldThroughThirdParty(order: SinglePassOrder): boolean {
  if (order.status !== 'paid' || order.externalSale?.collectedBy !== 'terzi') return false;
  const f = order.fulfillment?.status;
  return f !== 'annullato' && f !== 'rifiutata_location' && order.subtotalBaseCents > 0;
}

/** Ordine che può generare una commissione: pagato, non rimborsato del tutto, non annullato né rifiutato. */
export function isPrCommissionEligibleOrder(order: SinglePassOrder): boolean {
  return order.status === 'paid' && (netCollectedOrderCents(order) > 0 || isSoldThroughThirdParty(order));
}

function clampPct(n: unknown): number | null {
  return typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}

export function resolveOrderPrCommission(order: SinglePassOrder, state: PrCommissionState): PrCommissionRow {
  const venue = primaryVenueOfOrder(order);
  const ov = state.orders[order.id];
  const itemTitles = order.items.map((it) => it.title).filter(Boolean);

  let partnerId: PrPartnerId | null = null;
  let partnerSource: PrPartnerSource = 'nessuno';
  if (ov?.partnerId) {
    partnerId = ov.partnerId === 'none' ? null : isPrPartnerId(ov.partnerId) ? ov.partnerId : null;
    partnerSource = 'ordine';
  } else if (state.venuePartners[venue.key]) {
    const v = state.venuePartners[venue.key];
    partnerId = v === 'none' ? null : v;
    partnerSource = 'locale';
  } else {
    // Solo locale ed evento: i titoli delle righe ("aria aperta", "tavolo 55") darebbero falsi abbinamenti.
    partnerId = defaultPartnerForVenue(venue.key, venue.name, order.operational?.eventName || '');
    partnerSource = partnerId ? 'predefinito' : 'nessuno';
  }

  const venueShareCents = isSoldThroughThirdParty(order)
    ? order.subtotalBaseCents
    : resolveOrderVenuePayout(order).amountCents;
  const customRate = clampPct(ov?.ratePct);
  const ratePct = partnerId ? (customRate ?? PR_PARTNER_BY_ID[partnerId].ratePct) : 0;
  const customBase =
    typeof ov?.baseCents === 'number' && Number.isFinite(ov.baseCents) && ov.baseCents >= 0 ? Math.round(ov.baseCents) : null;
  const baseCents = customBase ?? venueShareCents;
  const provisionalCommissionCents = partnerId ? Math.round((baseCents * ratePct) / 100) : 0;
  const actualSpendCents =
    typeof ov?.actualSpendCents === 'number' && Number.isFinite(ov.actualSpendCents) && ov.actualSpendCents >= 0
      ? Math.round(ov.actualSpendCents)
      : null;
  const extraSpendCents = actualSpendCents === null ? 0 : Math.max(0, actualSpendCents - baseCents);
  const extraCommissionCents = partnerId ? Math.round((extraSpendCents * ratePct) / 100) : 0;
  const commissionCents = provisionalCommissionCents + extraCommissionCents;
  const collected = partnerId !== null && Boolean(ov?.collected);
  const rawReceived =
    typeof ov?.receivedCents === 'number' && Number.isFinite(ov.receivedCents) && ov.receivedCents >= 0
      ? Math.round(ov.receivedCents)
      : null;
  const receivedCents = partnerId === null ? 0 : (rawReceived ?? (collected ? commissionCents : 0));

  return {
    orderId: order.id,
    paidAt: order.paidAt,
    eventDate: orderEventDate(order),
    customerName: order.customer?.fullName || '',
    itemTitles,
    venueKey: venue.key,
    venueName: venue.name,
    partnerId,
    partnerSource,
    ratePct,
    rateIsCustom: partnerId !== null && customRate !== null,
    baseCents,
    baseIsCustom: customBase !== null,
    venueShareCents,
    commissionCents,
    provisionalCommissionCents,
    actualSpendCents,
    extraSpendCents,
    extraCommissionCents,
    spendNote: (ov?.spendNote || '').trim(),
    needsBase: partnerId !== null && baseCents <= 0 && actualSpendCents === null,
    collected,
    collectedAt: collected || receivedCents > 0 ? ov?.collectedAt || null : null,
    receivedCents,
    toCollectCents: collected ? 0 : Math.max(0, commissionCents - receivedCents),
    note: (ov?.note || '').trim(),
  };
}

export type PrPartnerBreakdown = {
  partnerId: PrPartnerId;
  label: string;
  ratePct: number;
  ordersCount: number;
  commissionCents: number;
  collectedCents: number;
  toCollectCents: number;
};

export type PrVenueAssignment = {
  venueKey: string;
  venueName: string;
  partnerId: PrPartnerId | null;
  /** true se scelto dall'operatore, false se viene dalle regole fisse. */
  isManual: boolean;
  ordersCount: number;
};

export type PrCommissionSummary = {
  /** Ordini con referente (commissione dovuta o da completare). */
  rows: PrCommissionRow[];
  /** Ordini pagati senza referente: nessuna commissione finché non se ne sceglie uno. */
  unassignedRows: PrCommissionRow[];
  byPartner: PrPartnerBreakdown[];
  venues: PrVenueAssignment[];
  totalCommissionCents: number;
  collectedCents: number;
  toCollectCents: number;
  collectedCount: number;
  toCollectCount: number;
  needsBaseCount: number;
  /** Totale sul solo prepagato (guadagno provvisorio). */
  provisionalCommissionCents: number;
  /** Commissioni in più dagli scontrini finali. */
  extraCommissionCents: number;
  finalBillCount: number;
};

/** Ordine con scontrino finale registrato: conta anche se la fee è stata rimborsata al cliente. */
function hasRecordedSpend(order: SinglePassOrder, state: PrCommissionState): boolean {
  const s = state.orders[order.id]?.actualSpendCents;
  return typeof s === 'number' && s > 0 && Boolean(order.paidAt) && order.status !== 'awaiting_payment';
}

export function summarizePrCommissions(orders: SinglePassOrder[], state: PrCommissionState): PrCommissionSummary {
  const all = orders
    .filter((o) => isPrCommissionEligibleOrder(o) || hasRecordedSpend(o, state))
    .toSorted((a, b) => (b.paidAt || b.createdAt).localeCompare(a.paidAt || a.createdAt))
    .map((o) => resolveOrderPrCommission(o, state));

  const rows = all.filter((r) => r.partnerId !== null);
  const unassignedRows = all.filter((r) => r.partnerId === null);

  const byPartnerMap = new Map<PrPartnerId, PrPartnerBreakdown>();
  for (const p of PR_PARTNERS) {
    byPartnerMap.set(p.id, {
      partnerId: p.id,
      label: p.label,
      ratePct: p.ratePct,
      ordersCount: 0,
      commissionCents: 0,
      collectedCents: 0,
      toCollectCents: 0,
    });
  }
  let totalCommissionCents = 0;
  let collectedCents = 0;
  let collectedCount = 0;
  let toCollectCount = 0;
  let needsBaseCount = 0;
  let provisionalCommissionCents = 0;
  let extraCommissionCents = 0;
  let finalBillCount = 0;
  for (const r of rows) {
    provisionalCommissionCents += r.provisionalCommissionCents;
    extraCommissionCents += r.extraCommissionCents;
    if (r.actualSpendCents !== null) finalBillCount += 1;
    const b = byPartnerMap.get(r.partnerId as PrPartnerId)!;
    b.ordersCount += 1;
    b.commissionCents += r.commissionCents;
    totalCommissionCents += r.commissionCents;
    if (r.needsBase) needsBaseCount += 1;
    const got = r.collected ? r.commissionCents : Math.min(r.receivedCents, r.commissionCents);
    b.collectedCents += got;
    collectedCents += got;
    b.toCollectCents += r.commissionCents - got;
    if (r.collected) collectedCount += 1;
    else if (r.commissionCents - got > 0) toCollectCount += 1;
  }

  const venueMap = new Map<string, PrVenueAssignment>();
  for (const r of all) {
    const prev = venueMap.get(r.venueKey);
    if (prev) {
      prev.ordersCount += 1;
      continue;
    }
    const manual = state.venuePartners[r.venueKey];
    venueMap.set(r.venueKey, {
      venueKey: r.venueKey,
      venueName: r.venueName,
      partnerId: manual ? (manual === 'none' ? null : manual) : defaultPartnerForVenue(r.venueKey, r.venueName),
      isManual: Boolean(manual),
      ordersCount: 1,
    });
  }

  return {
    rows,
    unassignedRows,
    byPartner: [...byPartnerMap.values()],
    venues: [...venueMap.values()].sort((a, b) => a.venueName.localeCompare(b.venueName, 'it')),
    totalCommissionCents,
    collectedCents,
    toCollectCents: totalCommissionCents - collectedCents,
    collectedCount,
    toCollectCount,
    needsBaseCount,
    provisionalCommissionCents,
    extraCommissionCents,
    finalBillCount,
  };
}

/**
 * Profitto totale di Luigi: fee concierge incassate + commissioni PR − fee Stripe.
 * `netAgencyFeeEurCents` del quadro fee è già «fee concierge − fee Stripe».
 */
export function computeTotalProfit(
  fee: { totalGrossAgencyFeeEurCents: number; totalStripeFeeEurCents: number; stripePayoutCostsEurCents?: number },
  pr: Pick<PrCommissionSummary, 'totalCommissionCents' | 'collectedCents' | 'toCollectCents'>,
): {
  conciergeFeeCents: number;
  prCommissionCents: number;
  stripeFeeCents: number;
  /** Trattenute Stripe sui bonifici (istantaneo su carta, cambio, rettifiche). */
  stripePayoutCostsCents: number;
  totalProfitCents: number;
  /** Stesso totale ma con le sole commissioni già incassate. */
  profitCollectedCents: number;
  prToCollectCents: number;
} {
  const payoutCosts = fee.stripePayoutCostsEurCents ?? 0;
  const totalProfitCents = fee.totalGrossAgencyFeeEurCents + pr.totalCommissionCents - fee.totalStripeFeeEurCents - payoutCosts;
  return {
    conciergeFeeCents: fee.totalGrossAgencyFeeEurCents,
    prCommissionCents: pr.totalCommissionCents,
    stripeFeeCents: fee.totalStripeFeeEurCents,
    stripePayoutCostsCents: payoutCosts,
    totalProfitCents,
    profitCollectedCents: totalProfitCents - pr.toCollectCents,
    prToCollectCents: pr.toCollectCents,
  };
}

/** Importo in euro scritto dall'operatore ("1.000", "150,50", "€ 80") in centesimi. */
export function parsePrEurToCents(raw: string): number | null {
  const clean = raw.replace(/[€\s]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
  if (!clean) return null;
  const n = Number(clean);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) : null;
}

/** Percentuale scritta dall'operatore ("15", "12,5", "20%"). */
export function parsePrPct(raw: string): number | null {
  const clean = raw.replace(/[%\s]/g, '').replace(',', '.');
  if (!clean) return null;
  const n = Number(clean);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}
