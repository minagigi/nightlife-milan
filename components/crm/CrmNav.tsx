import Link from 'next/link';
import { crmNavItems, type CrmNavKey } from '@/lib/crmNav';

/**
 * Barra del CRM: Diario | Clienti | Ordini | Commissioni e profitto | Recupero carrelli | Percorso lead | Lead da moduli | Ingressi QR | Analisi.
 * Usa `next/link` con `prefetch={false}` per transizioni istantanee senza tempeste di prefetch RSC.
 */
export default function CrmNav({ crmPath, active }: { crmPath: string; active?: CrmNavKey }) {
  return (
    <nav className="crm-nav" aria-label="Sezioni del CRM">
      <ul className="crm-nav-list">
        {crmNavItems(crmPath).map((item) => (
          <li key={item.key}>
            <Link
              className="crm-nav-link"
              href={item.href}
              prefetch={false}
              aria-current={item.key === active ? 'page' : undefined}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

