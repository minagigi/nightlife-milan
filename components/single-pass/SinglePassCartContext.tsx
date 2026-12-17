'use client';

import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  readCartFunnelSnapshot,
  trackEcommerceEvent,
  writeCartFunnelSnapshot,
} from '@/lib/analytics';
import { readClientAttribution } from './AttributionTracker';
import type { CartValidationResult } from '@/lib/single-pass/catalog';
import {
  SUPPORTED_CURRENCIES,
  convertEurBreakdown,
  convertEurCentsSingle,
  defaultCurrencyForLocaleAndCountry,
  formatMinorCurrency,
  normalizeSupportedCurrency,
  type SupportedCurrency,
} from '@/lib/single-pass/currency';

type CatalogModule = typeof import('@/lib/single-pass/catalog');
let cachedCatalogMod: CatalogModule | null = null;
let catalogModPromise: Promise<CatalogModule> | null = null;

function loadCatalogModule(): Promise<CatalogModule> {
  if (cachedCatalogMod) return Promise.resolve(cachedCatalogMod);
  if (!catalogModPromise) {
    catalogModPromise = import('@/lib/single-pass/catalog')
      .then((mod) => {
        cachedCatalogMod = mod;
        return mod;
      })
      .catch((err) => {
        catalogModPromise = null;
        throw err;
      });
  }
  return catalogModPromise;
}

const DEFAULT_FEE_RATE = 0.2;
const TRANSACTIONAL_PATH_RE = /\/(single-pass|capodanno-single-pass|cart|carrello|checkout|cassa|pagamento|account|area-riservata|i-miei-pass|thank-you|grazie|ordine-confermato)(\/|$)/i;

export type SinglePassCartItem = {
  skuId: string;
  quantity: number;
  dietaryChoice?: string;
  addedFromPath?: string;
  addedFromTitle?: string;
  channel?: 'single-pass' | 'venue';
};

export function cartRowKey(item: {
  skuId: string;
  channel?: 'single-pass' | 'venue';
}): string {
  return `${item.skuId}::${item.channel || 'venue'}`;
}

const STORAGE_KEY = 'nlm_single_pass_cart_v1';
const CURRENCY_STORAGE_KEY = 'nlm_preferred_currency_v1';
const CART_SESSION_STORAGE_KEY = 'nlm_cart_session_id_v1';
// «Acquista ora» porta al checkout solo l'articolo scelto: le altre righe del
// carrello restano qui e il cliente può riaggiungerle con un clic (17 dic 2026).
const PARKED_STORAGE_KEY = 'nlm_single_pass_cart_parked_v1';

export type BuyNowLine = {
  skuId: string;
  quantity?: number;
  dietaryChoice?: string;
  addedFromPath?: string;
  addedFromTitle?: string;
  channel?: 'single-pass' | 'venue';
};

function cartLineKey(i: { skuId: string; channel?: 'single-pass' | 'venue' }): string {
  return `${i.skuId}::${i.channel || 'venue'}`;
}

function mergeCartLines(
  base: SinglePassCartItem[],
  extra: SinglePassCartItem[],
): SinglePassCartItem[] {
  const seen = new Set(base.map(cartLineKey));
  return [...base, ...extra.filter((e) => !seen.has(cartLineKey(e)))];
}

function generateBrowserCartSessionId(): string {
  const bytes = new Uint8Array(20);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function readOrCreateCartSessionId(): string {
  try {
    const existing = localStorage.getItem(CART_SESSION_STORAGE_KEY) || '';
    if (/^[a-f0-9]{32,64}$/i.test(existing.trim())) {
      return existing.trim().toLowerCase();
    }
    const created = generateBrowserCartSessionId();
    localStorage.setItem(CART_SESSION_STORAGE_KEY, created);
    return created;
  } catch {
    return generateBrowserCartSessionId();
  }
}

const DEFAULT_FX_RATES: Record<SupportedCurrency, number> = {
  EUR: 1,
  USD: 1.07,
  GBP: 0.835,
  CHF: 0.94,
  PLN: 4.32,
  SEK: 11.55,
  NOK: 11.75,
  DKK: 7.46,
  CZK: 25.35,
  HUF: 407,
  RON: 4.98,
  BGN: 1.9558,
  ISK: 149,
  TRY: 36.8,
  AED: 3.93,
  SAR: 4.01,
  CAD: 1.49,
  AUD: 1.63,
  JPY: 164,
  CNY: 7.72,
  BRL: 6.18,
  RSD: 117.1,
};

type SinglePassCartContextValue = {
  items: SinglePassCartItem[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addItem: (
    skuId: string,
    quantity?: number,
    dietaryChoice?: string,
    openDrawer?: boolean,
    addedFromPath?: string,
    addedFromTitle?: string,
    channel?: 'single-pass' | 'venue',
  ) => void;
  /** Sostituisce il carrello con le sole righe indicate; le altre vanno in `parkedItems`. */
  buyNow: (lines: BuyNowLine[]) => void;
  parkedItems: SinglePassCartItem[];
  restoreParkedItems: () => void;
  updateQuantity: (skuId: string, quantity: number, channel?: 'single-pass' | 'venue') => void;
  updateDietary: (skuId: string, dietaryChoice: string, channel?: 'single-pass' | 'venue') => void;
  removeItem: (skuId: string, channel?: 'single-pass' | 'venue') => void;
  clearCart: (opts?: { converted?: boolean }) => void;
  hydrateCartItems: (
    nextItems: SinglePassCartItem[],
    opts?: { cartSessionId?: string },
  ) => void;
  cartSessionId: string;
  itemCount: number;
  totalGuests: number;
  subtotalBaseCents: number;
  totalFeeCents: number;
  grandTotalCents: number;
  effectiveFeeRate: number;
  hasMixedFeeRates: boolean;
  hasTerrazzaDuomo21: boolean;
  cartValidation: CartValidationResult;
  currency: SupportedCurrency;
  setCurrency: (next: SupportedCurrency) => void;
  fxRates: Record<SupportedCurrency, number>;
  fxUpdatedAt: string | null;
  convertedSubtotalMinor: number;
  convertedFeeMinor: number;
  convertedTotalMinor: number;
  currentFxRate: number;
  formatConvertedEurCents: (eurCents: number) => string;
  supportedCurrencies: readonly SupportedCurrency[];
  mounted: boolean;
};

const SinglePassCartContext = createContext<SinglePassCartContextValue | undefined>(undefined);

function validateStoredEntries(cat: CatalogModule, parsed: unknown): SinglePassCartItem[] {
  if (!Array.isArray(parsed)) return [];
  return parsed
    .filter(
      (entry): entry is SinglePassCartItem =>
        Boolean(entry) &&
        typeof entry === 'object' &&
        typeof (entry as SinglePassCartItem).skuId === 'string',
    )
    .flatMap((entry) => {
      const resolved = cat.resolveCatalogSku(entry.skuId);
      if (!resolved) return [];
      const entryChannel: 'single-pass' | 'venue' =
        entry.channel === 'single-pass'
          ? 'single-pass'
          : entry.channel === 'venue'
            ? 'venue'
            : cat.isSinglePassStorefrontPath(entry.addedFromPath)
              ? 'single-pass'
              : 'venue';
      if (!cat.isCheckoutItemAllowed(resolved, entryChannel).ok) {
        return [];
      }
      const minQty = cat.getSkuMinQuantity(resolved);
      const maxQty = cat.getSkuMaxQuantity(resolved);
      return [
        {
          skuId: entry.skuId,
          quantity: Math.max(minQty, Math.min(maxQty, Math.floor(Number(entry.quantity) || minQty))),
          ...(entry.dietaryChoice
            ? { dietaryChoice: String(entry.dietaryChoice).slice(0, 60) }
            : {}),
          ...(entry.addedFromPath
            ? { addedFromPath: String(entry.addedFromPath).slice(0, 200) }
            : {}),
          ...(entry.addedFromTitle
            ? { addedFromTitle: String(entry.addedFromTitle).slice(0, 140) }
            : {}),
          channel: entryChannel,
        },
      ];
    });
}

export function SinglePassCartProvider({
  children,
  locale = 'en',
}: {
  children: React.ReactNode;
  locale?: string;
}) {
  const [items, setItems] = useState<SinglePassCartItem[]>([]);
  const [parkedItems, setParkedItemsState] = useState<SinglePassCartItem[]>([]);
  // Copia sempre aggiornata: buyNow può finire dopo il caricamento asincrono del catalogo.
  const parkedRef = useRef<SinglePassCartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [catalogTick, setCatalogTick] = useState(0);
  const [currency, setCurrencyState] = useState<SupportedCurrency>(() =>
    defaultCurrencyForLocaleAndCountry(locale),
  );
  const [fxRates, setFxRates] = useState<Record<SupportedCurrency, number>>(DEFAULT_FX_RATES);
  const [fxUpdatedAt, setFxUpdatedAt] = useState<string | null>(null);
  const [cartSessionId, setCartSessionId] = useState<string>('');
  const userMutatedRef = useRef(false);
  const hydratedRef = useRef(false);
  const mutationGenRef = useRef(0);
  const pendingOpsRef = useRef(0);

  useEffect(() => {
    let cancelled = false;
    setCartSessionId(readOrCreateCartSessionId());

    let hasStoredItems = false;
    let parsedStored: unknown = null;
    try {
      const savedCurrency = localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (savedCurrency) {
        setCurrencyState(normalizeSupportedCurrency(savedCurrency));
      }
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw && raw !== '[]') {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed) && parsed.length > 0) {
          hasStoredItems = true;
          parsedStored = parsed;
        }
      }
    } catch {
      // Ignore corrupted storage
    }

    let parkedRaw: unknown = null;
    try {
      const rawParked = localStorage.getItem(PARKED_STORAGE_KEY);
      if (rawParked && rawParked !== '[]') parkedRaw = JSON.parse(rawParked) as unknown;
    } catch {
      parkedRaw = null;
    }
    if (Array.isArray(parkedRaw) && parkedRaw.length > 0) {
      const applyParked = (cat: CatalogModule) => {
        if (cancelled) return;
        const loaded = mergeCartLines(parkedRef.current, validateStoredEntries(cat, parkedRaw));
        parkedRef.current = loaded;
        setParkedItemsState(loaded);
      };
      if (cachedCatalogMod) applyParked(cachedCatalogMod);
      else loadCatalogModule().then(applyParked).catch(() => {});
    }

    const mountGen = mutationGenRef.current;
    if (!hasStoredItems) {
      hydratedRef.current = true;
      setMounted(true);
    } else if (cachedCatalogMod) {
      const valid = validateStoredEntries(cachedCatalogMod, parsedStored);
      setItems(valid);
      hydratedRef.current = true;
      setMounted(true);
    } else {
      loadCatalogModule()
        .then((cat) => {
          if (cancelled) return;
          setCatalogTick((t) => t + 1);
          if (mutationGenRef.current === mountGen) {
            const valid = validateStoredEntries(cat, parsedStored);
            setItems(valid);
          }
          hydratedRef.current = true;
          if (pendingOpsRef.current === 0) {
            setMounted(true);
          }
        })
        .catch(() => {
          if (cancelled) return;
          hydratedRef.current = true;
          if (pendingOpsRef.current === 0) {
            setMounted(true);
          }
        });
    }

    const fetchFx = () => {
      if (cancelled) return;
      fetch(`/api/single-pass/fx?locale=${encodeURIComponent(locale)}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (cancelled || !data?.ok || !data?.rates) return;
          setFxRates((prev) => ({ ...prev, ...data.rates }));
          if (data.updatedAt) setFxUpdatedAt(String(data.updatedAt));
          const hasManual = Boolean(localStorage.getItem(CURRENCY_STORAGE_KEY));
          if (!hasManual && data.defaultCurrency) {
            setCurrencyState(normalizeSupportedCurrency(data.defaultCurrency));
          }
        })
        .catch(() => {
          // Keep baseline rates
        });
    };

    const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';
    if (hasStoredItems || TRANSACTIONAL_PATH_RE.test(currentPath)) {
      fetchFx();
      return () => {
        cancelled = true;
      };
    }

    let fxTriggered = false;
    let fxTimer: number | null = null;
    const events = ['pointerdown', 'keydown', 'touchstart', 'scroll'] as const;
    const triggerOnce = () => {
      if (fxTriggered) return;
      fxTriggered = true;
      if (fxTimer !== null) {
        window.clearTimeout(fxTimer);
        fxTimer = null;
      }
      events.forEach((ev) => window.removeEventListener(ev, triggerOnce));
      fetchFx();
    };
    events.forEach((ev) => window.addEventListener(ev, triggerOnce, { once: true, passive: true }));
    fxTimer = window.setTimeout(triggerOnce, 4500);

    return () => {
      cancelled = true;
      if (fxTimer !== null) window.clearTimeout(fxTimer);
      events.forEach((ev) => window.removeEventListener(ev, triggerOnce));
    };
  }, [locale]);

  useEffect(() => {
    if (!mounted || !hydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors
    }
  }, [items, mounted]);

  useEffect(() => {
    if (!mounted || !hydratedRef.current || !cartSessionId || !userMutatedRef.current) return;
    const timer = window.setTimeout(() => {
      const attr = readClientAttribution();
      fetch('/api/single-pass/cart-sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          cartSessionId,
          locale,
          currency,
          stage: 'cart',
          cleared: items.length === 0,
          items,
          attribution: attr,
        }),
      }).catch(() => {});
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [items, mounted, cartSessionId, locale, currency]);

  const setCurrency = (next: SupportedCurrency) => {
    const clean = normalizeSupportedCurrency(next);
    setCurrencyState(clean);
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, clean);
    } catch {
      // Ignore quota errors
    }
  };

  const applyAddItemWithCatalog = (
    cat: CatalogModule,
    skuId: string,
    quantity: number,
    dietaryChoice: string | undefined,
    openDrawer: boolean,
    originPath: string | undefined,
    originTitle: string | undefined,
    channel: 'single-pass' | 'venue' | undefined,
  ) => {
    const sku = cat.resolveCatalogSku(skuId);
    if (!sku) return;
    const minQty = cat.getSkuMinQuantity(sku);
    const maxQty = cat.getSkuMaxQuantity(sku);
    const safeQty = Math.max(minQty, Math.min(maxQty, Math.floor(quantity)));
    const resolvedChannel: 'single-pass' | 'venue' =
      channel ||
      (cat.isSinglePassStorefrontPath(originPath) ? 'single-pass' : 'venue');
    if (!cat.isCheckoutItemAllowed(sku, resolvedChannel).ok) return;
    userMutatedRef.current = true;

    const linePricing = cat.computeSinglePassPrice(
      sku.basePriceCents,
      safeQty,
      cat.getSkuFeeRate(sku, resolvedChannel),
    );
    trackEcommerceEvent('add_to_cart', {
      currency: 'EUR',
      value: linePricing.lineTotalCents / 100,
      item_count: safeQty,
      items: [
        {
          item_id: sku.id,
          item_name: sku.titleIt || sku.titleEn,
          item_category: resolvedChannel,
          price: Number((linePricing.unitTotalCents / 100).toFixed(2)),
          quantity: safeQty,
        },
      ],
    });

    setItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.skuId === sku.id && (i.channel || 'venue') === resolvedChannel,
      );
      if (idx >= 0) {
        const next = [...prev];
        const cur = next[idx];
        next[idx] = {
          skuId: sku.id,
          quantity: Math.min(maxQty, cur.quantity + safeQty),
          dietaryChoice: dietaryChoice || cur.dietaryChoice || sku.dietaryPreset,
          addedFromPath: cur.addedFromPath || originPath,
          addedFromTitle: cur.addedFromTitle || originTitle,
          channel: channel || cur.channel || resolvedChannel,
        };
        return next;
      }
      return [
        ...prev,
        {
          skuId: sku.id,
          quantity: safeQty,
          ...(dietaryChoice || sku.dietaryPreset
            ? { dietaryChoice: dietaryChoice || sku.dietaryPreset }
            : {}),
          ...(originPath ? { addedFromPath: originPath } : {}),
          ...(originTitle ? { addedFromTitle: originTitle } : {}),
          channel: resolvedChannel,
        },
      ];
    });
    if (openDrawer) setCartOpen(true);
  };

  const addItem = (
    skuId: string,
    quantity = 1,
    dietaryChoice?: string,
    openDrawer = true,
    addedFromPath?: string,
    addedFromTitle?: string,
    channel?: 'single-pass' | 'venue',
  ) => {
    // Chi torna a riempire il carrello ritrova anche le righe messe da parte da «Acquista ora».
    if (parkedRef.current.length > 0) restoreParkedItems();
    mutationGenRef.current += 1;
    const originPath =
      addedFromPath ||
      (typeof window !== 'undefined' ? window.location.pathname.slice(0, 200) : undefined);
    const originTitle =
      addedFromTitle ||
      (typeof document !== 'undefined' ? document.title.slice(0, 140) : undefined);

    if (cachedCatalogMod) {
      applyAddItemWithCatalog(
        cachedCatalogMod,
        skuId,
        quantity,
        dietaryChoice,
        openDrawer,
        originPath,
        originTitle,
        channel,
      );
      return;
    }

    pendingOpsRef.current += 1;
    setMounted(false);
    loadCatalogModule()
      .then((cat) => {
        setCatalogTick((t) => t + 1);
        applyAddItemWithCatalog(
          cat,
          skuId,
          quantity,
          dietaryChoice,
          openDrawer,
          originPath,
          originTitle,
          channel,
        );
      })
      .finally(() => {
        pendingOpsRef.current = Math.max(0, pendingOpsRef.current - 1);
        hydratedRef.current = true;
        if (pendingOpsRef.current === 0) {
          setMounted(true);
        }
      });
  };

  const updateQuantity = (
    skuId: string,
    quantity: number,
    channel?: 'single-pass' | 'venue',
  ) => {
    const safeQty = Math.floor(quantity);
    if (safeQty <= 0) {
      removeItem(skuId, channel);
      return;
    }
    mutationGenRef.current += 1;
    const applyQty = (cat: CatalogModule | null) => {
      const sku = cat ? cat.resolveCatalogSku(skuId) : null;
      const minQty = sku ? cat!.getSkuMinQuantity(sku) : 1;
      const maxQty = sku ? cat!.getSkuMaxQuantity(sku) : 10;
      if (safeQty < minQty) {
        removeItem(skuId, channel);
        return;
      }
      userMutatedRef.current = true;
      setItems((prev) =>
        prev.map((item) =>
          item.skuId === skuId && (!channel || (item.channel || 'venue') === channel)
            ? { ...item, quantity: Math.max(minQty, Math.min(maxQty, safeQty)) }
            : item,
        ),
      );
    };
    if (cachedCatalogMod) {
      applyQty(cachedCatalogMod);
    } else {
      loadCatalogModule()
        .then((cat) => {
          setCatalogTick((t) => t + 1);
          applyQty(cat);
        })
        .catch(() => applyQty(null));
    }
  };

  const updateDietary = (
    skuId: string,
    dietaryChoice: string,
    channel?: 'single-pass' | 'venue',
  ) => {
    mutationGenRef.current += 1;
    userMutatedRef.current = true;
    setItems((prev) =>
      prev.map((item) =>
        item.skuId === skuId && (!channel || (item.channel || 'venue') === channel)
          ? { ...item, dietaryChoice }
          : item,
      ),
    );
  };

  const removeItem = (skuId: string, channel?: 'single-pass' | 'venue') => {
    mutationGenRef.current += 1;
    userMutatedRef.current = true;
    setItems((prev) =>
      prev.filter(
        (i) => !(i.skuId === skuId && (!channel || (i.channel || 'venue') === channel)),
      ),
    );
  };

  const writeParkedItems = (next: SinglePassCartItem[]) => {
    parkedRef.current = next;
    setParkedItemsState(next);
    try {
      if (next.length > 0) localStorage.setItem(PARKED_STORAGE_KEY, JSON.stringify(next));
      else localStorage.removeItem(PARKED_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const restoreParkedItems = () => {
    const toRestore = parkedRef.current;
    if (toRestore.length === 0) return;
    mutationGenRef.current += 1;
    userMutatedRef.current = true;
    setItems((prev) => mergeCartLines(prev, toRestore));
    writeParkedItems([]);
  };

  const buyNow = (lines: BuyNowLine[]) => {
    const wanted = lines.filter((l) => l && typeof l.skuId === 'string' && l.skuId);
    if (wanted.length === 0) return;
    mutationGenRef.current += 1;
    const originPath =
      typeof window !== 'undefined' ? window.location.pathname.slice(0, 200) : undefined;
    const originTitle =
      typeof document !== 'undefined' ? document.title.slice(0, 140) : undefined;
    const snapshotItems = items;
    const wasHydrated = hydratedRef.current;

    const apply = (cat: CatalogModule) => {
      // Si svuota il carrello solo se almeno un articolo scelto è davvero acquistabile.
      const valid = wanted.flatMap((l) => {
        const sku = cat.resolveCatalogSku(l.skuId);
        if (!sku) return [];
        const ch: 'single-pass' | 'venue' =
          l.channel ||
          (cat.isSinglePassStorefrontPath(l.addedFromPath || originPath) ? 'single-pass' : 'venue');
        if (!cat.isCheckoutItemAllowed(sku, ch).ok) return [];
        return [{ ...l, channel: ch }];
      });
      if (valid.length === 0) return;
      const wantedKeys = new Set(valid.map((l) => cartLineKey(l)));
      let current = snapshotItems;
      if (!wasHydrated) {
        // Clic prima che il carrello salvato sia caricato: le righe salvate vanno messe da parte, non perse.
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          current = raw ? validateStoredEntries(cat, JSON.parse(raw) as unknown) : [];
        } catch {
          current = [];
        }
      }
      const toPark = current.filter((i) => !wantedKeys.has(cartLineKey(i)));
      const prevParked = parkedRef.current;
      const nextParked = [
        ...prevParked.filter((p) => !toPark.some((t) => cartLineKey(t) === cartLineKey(p))),
        ...toPark,
      ].filter((p) => !wantedKeys.has(cartLineKey(p)));
      if (
        nextParked.length !== prevParked.length ||
        nextParked.some((p, i) => p !== prevParked[i])
      ) {
        writeParkedItems(nextParked);
      }
      userMutatedRef.current = true;
      // Stessa quantità scelta sulla pagina: mai sommata a quella di un clic precedente.
      setItems([]);
      for (const l of valid) {
        applyAddItemWithCatalog(
          cat,
          l.skuId,
          l.quantity ?? 1,
          l.dietaryChoice,
          false,
          l.addedFromPath || originPath,
          l.addedFromTitle || originTitle,
          l.channel,
        );
      }
    };

    if (cachedCatalogMod) {
      apply(cachedCatalogMod);
      return;
    }
    pendingOpsRef.current += 1;
    setMounted(false);
    loadCatalogModule()
      .then((cat) => {
        setCatalogTick((t) => t + 1);
        apply(cat);
      })
      .finally(() => {
        pendingOpsRef.current = Math.max(0, pendingOpsRef.current - 1);
        hydratedRef.current = true;
        if (pendingOpsRef.current === 0) {
          setMounted(true);
        }
      });
  };

  const clearCart = (opts?: { converted?: boolean }) => {
    mutationGenRef.current += 1;
    hydratedRef.current = true;
    if (opts?.converted) {
      userMutatedRef.current = false;
      const prevSnap = readCartFunnelSnapshot();
      if (prevSnap) {
        writeCartFunnelSnapshot({ ...prevSnap, active: false, purchased: true });
      }
      const nextSessionId = generateBrowserCartSessionId();
      setCartSessionId(nextSessionId);
      try {
        localStorage.setItem(CART_SESSION_STORAGE_KEY, nextSessionId);
        localStorage.setItem(STORAGE_KEY, '[]');
      } catch {
        // Ignore storage errors
      }
      // Le righe messe da parte da «Acquista ora» restano salvate: tornano al prossimo
      // «Aggiungi al carrello» o col pulsante nel checkout.
      setItems([]);
      return;
    }
    userMutatedRef.current = true;
    writeCartFunnelSnapshot(null);
    try {
      localStorage.setItem(STORAGE_KEY, '[]');
    } catch {
      // Ignore storage errors
    }
    setItems([]);
  };

  const hydrateCartItems = (
    nextItems: SinglePassCartItem[],
    opts?: { cartSessionId?: string },
  ) => {
    mutationGenRef.current += 1;
    const applyHydrate = (cat: CatalogModule) => {
      const valid = validateStoredEntries(cat, nextItems);
      if (valid.length === 0) return;
      userMutatedRef.current = false;
      if (opts?.cartSessionId && /^[a-f0-9]{32,64}$/i.test(opts.cartSessionId.trim())) {
        const adopted = opts.cartSessionId.trim().toLowerCase();
        setCartSessionId(adopted);
        try {
          localStorage.setItem(CART_SESSION_STORAGE_KEY, adopted);
        } catch {
          // Ignore storage errors
        }
      }
      hydratedRef.current = true;
      setItems(valid);
    };
    if (cachedCatalogMod) {
      applyHydrate(cachedCatalogMod);
    } else {
      pendingOpsRef.current += 1;
      setMounted(false);
      loadCatalogModule()
        .then((cat) => {
          setCatalogTick((t) => t + 1);
          applyHydrate(cat);
        })
        .finally(() => {
          pendingOpsRef.current = Math.max(0, pendingOpsRef.current - 1);
          hydratedRef.current = true;
          if (pendingOpsRef.current === 0) {
            setMounted(true);
          }
        });
    }
  };

  const totals = useMemo(() => {
    void catalogTick;
    const rate = fxRates[currency] || 1;
    const cat = cachedCatalogMod;

    if (items.length === 0 || !cat) {
      const convertedEmpty = convertEurBreakdown(0, 0, currency, rate);
      return {
        itemCount: 0,
        totalGuests: 0,
        subtotalBaseCents: 0,
        totalFeeCents: 0,
        grandTotalCents: 0,
        effectiveFeeRate: DEFAULT_FEE_RATE,
        hasMixedFeeRates: false,
        hasTerrazzaDuomo21: false,
        cartValidation: { ok: true } as CartValidationResult,
        convertedSubtotalMinor: convertedEmpty.subtotalMinor,
        convertedFeeMinor: convertedEmpty.feeMinor,
        convertedTotalMinor: convertedEmpty.totalMinor,
        currentFxRate: convertedEmpty.rate,
      };
    }

    let itemCount = 0;
    let totalGuests = 0;
    let subtotalBaseCents = 0;
    let totalFeeCents = 0;
    let grandTotalCents = 0;
    const distinctFeeRates = new Set<number>();
    let hasTerrazzaDuomo21 = false;
    const resolvedPairs: Array<{ sku: NonNullable<ReturnType<CatalogModule['resolveCatalogSku']>>; quantity: number }> = [];

    for (const item of items) {
      const sku = cat.resolveCatalogSku(item.skuId);
      if (!sku) continue;
      const itemChannel = item.channel || 'venue';
      if (!cat.isCheckoutItemAllowed(sku, itemChannel).ok) continue;
      if (sku.venueId === 'terrazza-duomo-21') hasTerrazzaDuomo21 = true;
      const skuFeeRate = cat.getSkuFeeRate(sku, itemChannel);
      distinctFeeRates.add(skuFeeRate);
      const pricing = cat.computeSinglePassPrice(sku.basePriceCents, item.quantity, skuFeeRate);
      itemCount += item.quantity;
      totalGuests += Math.max(0, sku.guestsPerUnit ?? 1) * item.quantity;
      subtotalBaseCents += pricing.lineBaseCents;
      totalFeeCents += pricing.lineFeeCents;
      grandTotalCents += pricing.lineTotalCents;
      resolvedPairs.push({ sku, quantity: item.quantity });
    }

    const hasMixedFeeRates = distinctFeeRates.size > 1;
    const effectiveFeeRate =
      distinctFeeRates.size === 1
        ? Array.from(distinctFeeRates)[0]
        : subtotalBaseCents > 0
          ? Math.round((totalFeeCents / subtotalBaseCents) * 10000) / 10000
          : cat.SINGLE_PASS_FEE_RATE;
    const terrazzaValidation = cat.validateTerrazzaDuomoCart(resolvedPairs);
    const apricaValidation = cat.validateApricaCart(resolvedPairs);
    const carlsbergValidation = cat.validateCarlsbergKidsCart(resolvedPairs);
    const addonValidation = cat.validateAddonRequiresBaseCart(resolvedPairs);
    const cartValidation: CartValidationResult = !terrazzaValidation.ok
      ? terrazzaValidation
      : !apricaValidation.ok
        ? apricaValidation
        : !carlsbergValidation.ok
          ? carlsbergValidation
          : addonValidation;

    const converted = convertEurBreakdown(subtotalBaseCents, totalFeeCents, currency, rate);
    return {
      itemCount,
      totalGuests,
      subtotalBaseCents,
      totalFeeCents,
      grandTotalCents,
      effectiveFeeRate,
      hasMixedFeeRates,
      hasTerrazzaDuomo21,
      cartValidation,
      convertedSubtotalMinor: converted.subtotalMinor,
      convertedFeeMinor: converted.feeMinor,
      convertedTotalMinor: converted.totalMinor,
      currentFxRate: converted.rate,
    };
  }, [items, currency, fxRates, catalogTick]);

  const formatConvertedEurCents = (eurCents: number) => {
    const minor = convertEurCentsSingle(eurCents, currency, totals.currentFxRate);
    return formatMinorCurrency(minor, currency, locale);
  };

  useEffect(() => {
    if (!mounted || !hydratedRef.current) return;
    const ABANDON_IDLE_MS = 25 * 60 * 1000;
    const prev = readCartFunnelSnapshot();
    const now = Date.now();

    if (items.length === 0) {
      if (prev && !prev.purchased) {
        writeCartFunnelSnapshot(null);
      }
      return;
    }

    if (
      prev &&
      prev.active &&
      !prev.purchased &&
      !prev.abandonedSent &&
      now - prev.lastTouchMs >= ABANDON_IDLE_MS
    ) {
      trackEcommerceEvent('cart_abandoned', {
        currency: 'EUR',
        value: prev.valueEur || totals.grandTotalCents / 100,
        item_count: prev.itemCount || totals.itemCount,
        abandon_stage: prev.stage,
        ...(prev.orderId ? { order_id: prev.orderId } : {}),
      });
      writeCartFunnelSnapshot({
        ...prev,
        valueEur: Number((totals.grandTotalCents / 100).toFixed(2)),
        itemCount: totals.itemCount,
        abandonedSent: true,
        lastTouchMs: now,
      });
      return;
    }

    const nextSnap = {
      active: true,
      stage: prev?.stage || ('cart' as const),
      valueEur: Number((totals.grandTotalCents / 100).toFixed(2)),
      itemCount: totals.itemCount,
      orderId: prev?.orderId,
      lastTouchMs: userMutatedRef.current || !prev ? now : prev.lastTouchMs,
      purchased: false,
      abandonedSent: Boolean(prev?.abandonedSent),
    };
    writeCartFunnelSnapshot(nextSnap);

    const idleTimer = window.setTimeout(() => {
      const latest = readCartFunnelSnapshot();
      if (!latest || !latest.active || latest.purchased || latest.abandonedSent) return;
      trackEcommerceEvent('cart_abandoned', {
        currency: 'EUR',
        value: latest.valueEur,
        item_count: latest.itemCount,
        abandon_stage: latest.stage,
        ...(latest.orderId ? { order_id: latest.orderId } : {}),
      });
      writeCartFunnelSnapshot({ ...latest, abandonedSent: true });
    }, ABANDON_IDLE_MS);

    return () => window.clearTimeout(idleTimer);
  }, [mounted, items.length, totals.grandTotalCents, totals.itemCount]);

  return (
    <SinglePassCartContext.Provider
      value={{
        items,
        isCartOpen,
        setCartOpen,
        addItem,
        buyNow,
        parkedItems,
        restoreParkedItems,
        updateQuantity,
        updateDietary,
        removeItem,
        clearCart,
        hydrateCartItems,
        cartSessionId,
        ...totals,
        currency,
        setCurrency,
        fxRates,
        fxUpdatedAt,
        formatConvertedEurCents,
        supportedCurrencies: SUPPORTED_CURRENCIES,
        mounted,
      }}
    >
      {children}
    </SinglePassCartContext.Provider>
  );
}

export function useSinglePassCart() {
  const ctx = useContext(SinglePassCartContext);
  if (!ctx) {
    throw new Error('useSinglePassCart must be used within a SinglePassCartProvider');
  }
  return ctx;
}
