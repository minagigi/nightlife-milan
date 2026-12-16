'use client';

import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react';
import { usePathname } from 'next/navigation';
import { Search } from 'lucide-react';
import { isInternalAdminPath } from './HidePublicSiteChrome';

type LoadedSearchProps = {
  currentLocale: string;
  initialOpen?: boolean;
};

const DEFAULT_ARIA_EN = 'Open global search (Clubs, Events, NYE 2027, Guides)';

const TRIGGER_COPY_35: Readonly<Record<string, { label: string; aria: string }>> = {
  it: { label: 'Cerca', aria: 'Apri ricerca globale (Club, Eventi, Capodanno, Guide)' },
  en: { label: 'Search', aria: DEFAULT_ARIA_EN },
  es: { label: 'Buscar', aria: 'Abrir búsqueda global (Clubs, Eventos, Nochevieja 2027, Guías)' },
  fr: { label: 'Rechercher', aria: 'Ouvrir la recherche globale (Clubs, Soirées, Nouvel An 2027, Guides)' },
  de: { label: 'Suche', aria: 'Globale Suche öffnen (Clubs, Events, Silvester 2027, Guides)' },
  pt: { label: 'Pesquisar', aria: 'Abrir pesquisa global (Clubs, Eventos, Réveillon 2027, Guias)' },
  ru: { label: 'Поиск', aria: 'Открыть глобальный поиск (Клубы, События, Новый год 2027, Гиды)' },
  zh: { label: '搜索', aria: '打开全局搜索（俱乐部、活动、2027跨年、指南）' },
  ar: { label: 'بحث', aria: 'فتح البحث الشامل (النوادي، الفعاليات، رأس السنة 2027، الأدلة)' },
  nl: { label: 'Zoeken', aria: DEFAULT_ARIA_EN },
  tr: { label: 'Ara', aria: DEFAULT_ARIA_EN },
  bg: { label: 'Търсене', aria: DEFAULT_ARIA_EN },
  hr: { label: 'Pretraži', aria: DEFAULT_ARIA_EN },
  cs: { label: 'Hledat', aria: DEFAULT_ARIA_EN },
  da: { label: 'Søg', aria: DEFAULT_ARIA_EN },
  et: { label: 'Otsi', aria: DEFAULT_ARIA_EN },
  fi: { label: 'Haku', aria: DEFAULT_ARIA_EN },
  el: { label: 'Αναζήτηση', aria: DEFAULT_ARIA_EN },
  hu: { label: 'Keresés', aria: DEFAULT_ARIA_EN },
  ga: { label: 'Cuardaigh', aria: DEFAULT_ARIA_EN },
  lv: { label: 'Meklēt', aria: DEFAULT_ARIA_EN },
  lt: { label: 'Ieškoti', aria: DEFAULT_ARIA_EN },
  mt: { label: 'Fittex', aria: DEFAULT_ARIA_EN },
  pl: { label: 'Szukaj', aria: DEFAULT_ARIA_EN },
  ro: { label: 'Caută', aria: DEFAULT_ARIA_EN },
  sk: { label: 'Hľadať', aria: DEFAULT_ARIA_EN },
  sl: { label: 'Išči', aria: DEFAULT_ARIA_EN },
  sv: { label: 'Sök', aria: DEFAULT_ARIA_EN },
  no: { label: 'Søk', aria: DEFAULT_ARIA_EN },
  is: { label: 'Leita', aria: DEFAULT_ARIA_EN },
  uk: { label: 'Пошук', aria: DEFAULT_ARIA_EN },
  sq: { label: 'Kërko', aria: DEFAULT_ARIA_EN },
  sr: { label: 'Pretraži', aria: DEFAULT_ARIA_EN },
  bs: { label: 'Pretraži', aria: DEFAULT_ARIA_EN },
  mk: { label: 'Пребарај', aria: DEFAULT_ARIA_EN },
};

let cachedSearchPromise: Promise<{ default: ComponentType<LoadedSearchProps> }> | null = null;

function loadGlobalSearchModule() {
  if (!cachedSearchPromise) {
    cachedSearchPromise = import('./GlobalSearch');
  }
  return cachedSearchPromise;
}

export default function GlobalSearchLazy({ currentLocale }: { currentLocale: string }) {
  const pathname = usePathname();
  const isAdmin = isInternalAdminPath(pathname);
  const [LoadedSearch, setLoadedSearch] = useState<ComponentType<LoadedSearchProps> | null>(null);
  const [activated, setActivated] = useState(false);
  const activatingRef = useRef(false);

  const warmModule = useCallback(() => {
    if (isAdmin) return;
    loadGlobalSearchModule().catch(() => {
      cachedSearchPromise = null;
    });
  }, [isAdmin]);

  const activateAndOpen = useCallback(() => {
    if (isAdmin || activatingRef.current) return;
    if (typeof window !== 'undefined' && isInternalAdminPath(window.location.pathname)) return;
    activatingRef.current = true;
    loadGlobalSearchModule()
      .then((mod) => {
        setLoadedSearch(() => mod.default);
        setActivated(true);
      })
      .catch(() => {
        cachedSearchPromise = null;
        activatingRef.current = false;
      });
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin || activated) return;
    if (isInternalAdminPath(window.location.pathname)) return;
    const urlQuery = new URLSearchParams(window.location.search).get('q')?.trim() || '';
    if (urlQuery) {
      activateAndOpen();
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (isInternalAdminPath(window.location.pathname)) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        activateAndOpen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAdmin, activated, activateAndOpen]);

  if (isAdmin) return null;

  if (activated && LoadedSearch) {
    return <LoadedSearch currentLocale={currentLocale} initialOpen={true} />;
  }

  const copy = TRIGGER_COPY_35[currentLocale] || TRIGGER_COPY_35.en;

  return (
    <button
      type="button"
      onClick={activateAndOpen}
      onMouseEnter={warmModule}
      onFocus={warmModule}
      className="nlm-search-trigger flex items-center justify-center md:justify-between gap-2.5 min-h-11 min-w-11 md:px-3.5 py-2 border border-[#EAE3D5]/28 bg-[#050505] text-[#F6F1E7] hover:border-[#EAE3D5] hover:text-[#F6F1E7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
      aria-label={copy.aria}
      aria-keyshortcuts="Control+K Meta+K"
      aria-controls="global-search-dialog"
      aria-expanded={false}
      aria-haspopup="dialog"
    >
      <Search className="w-4 h-4 text-[#F6F1E7] shrink-0" />
      <span className="hidden md:inline font-sans text-[13px] font-semibold uppercase tabular-nums tracking-[0.04em] text-[#F6F1E7]">
        {copy.label}
      </span>
      <kbd className="hidden xl:inline-flex items-center px-1.5 py-0.5 border border-[#EAE3D5]/24 bg-[#0B0A09] font-sans text-[13px] tabular-nums text-[#C2B9AA]">
        ⌘K
      </kbd>
    </button>
  );
}
