import { crmNavItems, type CrmNavKey } from '@/lib/crmNav';

/**
 * Barra del CRM: Diario | Clienti | Ordini | Recupero carrelli | Percorso lead | Analisi.
 * Componente server senza script; fascia scura leggibile sia sulle pagine chiare sia su quelle scure.
 */
export default function CrmNav({ crmPath, active }: { crmPath: string; active?: CrmNavKey }) {
  return (
    <nav className="crm-nav" aria-label="Sezioni del CRM">
      <ul className="crm-nav-list">
        {crmNavItems(crmPath).map((item) => (
          <li key={item.key}>
            <a className="crm-nav-link" href={item.href} aria-current={item.key === active ? 'page' : undefined}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
